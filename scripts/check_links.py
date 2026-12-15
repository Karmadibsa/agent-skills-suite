"""Vérification locale des destinations Markdown, sans accès réseau."""
from functools import lru_cache
from html import unescape
from pathlib import Path
import re
from urllib.parse import unquote

FENCE = re.compile(r"^ {0,3}(\x60{3,}|~{3,})")
LINK = re.compile(
    r"(?<!\\)\[[^\]\n]*\]\(\s*(?:<([^>\n]+)>|((?:[^\s()\\]|\\.|\([^()\n]*\))+))"
    r"""(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?\s*\)"""
)
DEFINITION = re.compile(r"^ {0,3}\[[^\]]+\]:\s*(?:<([^>]+)>|(\S+))")
HEADING = re.compile(r"^ {0,3}#{1,6}\s+(.+?)\s*$")
ANCHOR = re.compile(r"""<(?:a|h[1-6])\b[^>]*\b(?:name|id)=["']([^"']+)["']""", re.I)


def prose(text):
    fence = None
    for line_no, line in enumerate(text.splitlines(), 1):
        block = re.sub(r"^(?: {0,3}> ?)+", "", line)
        if fence:
            if re.fullmatch(r" {0,3}" + fence[0] + "{%d,}" % len(fence) + r"\s*", block):
                fence = None
            continue
        marker = FENCE.match(block)
        if marker:
            fence = marker[1]
        else:
            yield line_no, block


def anchors(text):
    found = set(ANCHOR.findall(text))
    for _, line in prose(text):
        heading = HEADING.match(line)
        if not heading:
            continue
        title = re.sub(r"\s+#+$", "", heading[1]).strip()
        title = LINK.sub(lambda m: m[0].split("](")[0][1:], title)
        base = re.sub(r"[^\w -]", "", unescape(title).lower()).replace(" ", "-")
        slug, n = base, 0
        while slug in found:
            n += 1
            slug = f"{base}-{n}"
        found.add(slug)
    return found


def check_links(root: Path, sources):
    root = root.resolve()

    @lru_cache(maxsize=None)
    def titles(path):
        return anchors(path.read_text(encoding="utf-8-sig"))

    for source in sources:
        name = source.relative_to(root).as_posix()
        for number, line in prose(source.read_text(encoding="utf-8-sig")):
            plain = re.sub(r"(\x60+).*?\1", "code", line)
            matches = list(LINK.finditer(plain))
            definition = DEFINITION.match(plain)
            if definition:
                matches.append(definition)
            for match in matches:
                dest = match[1] or match[2]
                if re.match(r"^(?:[a-zA-Z][\w+.-]*:|//)", dest):
                    continue
                path, _, fragment = dest.partition("#")
                path = unquote(path.partition("?")[0])
                path = re.sub(r"\\([()])", r"\1", path)
                target = (root / path[1:] if path.startswith("/") else
                          source.parent / path if path else source)
                try:
                    target = target.resolve()
                    exists = target.is_relative_to(root) and target.exists()
                except (ValueError, OSError, RuntimeError):
                    exists = False
                if not exists:
                    yield f"{name}:{number}: cible introuvable {dest}"
                elif fragment and target.is_file() and target.suffix.lower() in {".md", ".markdown"}:
                    if unquote(fragment) not in titles(target):
                        yield f"{name}:{number}: ancre introuvable {dest}"
