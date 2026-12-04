#!/usr/bin/env python3
"""Vérification automatique d'un livrable académique au format Word (.docx).

Bibliothèque standard seulement (Python 3.10+). Lit le .docx comme une archive XML,
sans le modifier, et rend un tableau de contrôles avec un statut par ligne :

  OK          contrôle passé
  ÉCART       problème à corriger (code de sortie 1)
  À VÉRIFIER  le script ne peut pas trancher seul : contrôle humain
  NON FAIT    contrôle non exécuté (option absente, pas de réseau…)

Usage :
  python verifier_livrable.py livrable.docx
  python verifier_livrable.py livrable.docx --config consignes.json --pdf livrable.pdf
  python verifier_livrable.py livrable.docx --en-ligne          # résout les DOI et ouvre les URL
  python verifier_livrable.py livrable.docx --blocs blocs/      # découpe le texte pour un détecteur de similarité
  python verifier_livrable.py livrable.docx --json              # sortie JSON

Fichier de configuration (JSON, toutes les clés sont facultatives) :
  {
    "titres_obligatoires": ["Introduction", "Conclusion", "Références"],
    "chaines_interdites": ["Nom de l'ancienne entreprise"],
    "chaines_obligatoires": ["Déclaration d'usage de l'IA"],
    "pages_min": 15, "pages_max": 20,
    "references_min": 15,
    "titres_bibliographie": ["Références", "Bibliographie"],
    "anonyme": false,
    "auteur_attendu": "Prénom Nom"
  }
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
import zipfile
from dataclasses import asdict, dataclass
from pathlib import Path

W = "{http://schemas.openxmlformats.org/wordprocessingml/2006/main}"
REL = "{http://schemas.openxmlformats.org/package/2006/relationships}"
DC = "{http://purl.org/dc/elements/1.1/}"
CP = "{http://schemas.openxmlformats.org/package/2006/metadata/core-properties}"
EP = "{http://schemas.openxmlformats.org/officeDocument/2006/extended-properties}"

RESIDUS = (
    "Erreur ! Signet non défini", "Erreur ! Source du renvoi introuvable",
    "Error! Bookmark not defined", "Error! Reference source not found",
    "[À COMPLÉTER]", "[A COMPLETER]", "[À VÉRIFIER]", "TODO", "XXX", "Lorem ipsum",
)
TITRES_BIBLIO = ("Références", "Références bibliographiques", "Bibliographie", "References", "Bibliography")
DOI_RE = re.compile(r"10\.\d{4,9}/[^\s\"<>)\]]+")
YEAR = r"(?:\d{4}[a-z]?|s\. ?d\.)"
NAME = r"[A-ZÀ-ÖØ-Þ][\w'’\-]+(?: (?:de|du|van|von|der|le|la) [A-ZÀ-ÖØ-Þ][\w'’\-]+)?"
PAREN_RE = re.compile(r"\(([^()]*?\b" + YEAR + r"[^()]*)\)")
NARR_RE = re.compile(r"(" + NAME + r")(?: (?:et|&) " + NAME + r"| et al\.)? \((" + YEAR + r")")
CHUNK_RE = re.compile(r"(" + NAME + r")(?:,? (?:et|&) " + NAME + r"|,? et al\.)?, (" + YEAR + r")")
UA = "verifier-livrable/1.0 (controle de bibliographie)"


@dataclass
class Ligne:
    id: str
    controle: str
    statut: str
    detail: str


def fold(s: str) -> str:
    return "".join(c for c in unicodedata.normalize("NFKD", s) if not unicodedata.combining(c)).lower()


def ptext(p: ET.Element) -> str:
    out = []
    for el in p.iter():
        if el.tag == W + "t" and el.text:
            out.append(el.text)
        elif el.tag in (W + "tab", W + "br"):
            out.append(" ")
    return "".join(out)


def instr_text(root: ET.Element) -> str:
    parts = [el.text or "" for el in root.iter(W + "instrText")]
    parts += [el.get(W + "instr", "") for el in root.iter(W + "fldSimple")]
    return " ".join(parts)


class Docx:
    def __init__(self, path: Path):
        self.zf = zipfile.ZipFile(path)
        self.names = set(self.zf.namelist())
        self.doc = self.xml("word/document.xml")
        self.styles = self._styles()

    def xml(self, name: str) -> ET.Element | None:
        return ET.fromstring(self.zf.read(name)) if name in self.names else None

    def _styles(self) -> dict[str, tuple[str, int | None]]:
        """styleId -> (nom en minuscules, niveau de titre ou None)."""
        out: dict[str, tuple[str, int | None]] = {}
        root = self.xml("word/styles.xml")
        if root is None:
            return out
        for st in root.iter(W + "style"):
            sid = st.get(W + "styleId", "")
            name_el = st.find(W + "name")
            name = (name_el.get(W + "val", "") if name_el is not None else sid).lower()
            lvl = None
            m = re.match(r"(?:heading|titre) ?(\d)$", name) or re.match(r"(?:heading|titre)(\d)$", sid.lower())
            if m:
                lvl = int(m.group(1))
            else:
                ol = st.find(f"{W}pPr/{W}outlineLvl")
                if ol is not None and name not in ("normal",):
                    lvl = int(ol.get(W + "val", "9")) + 1
                    lvl = lvl if lvl <= 6 else None
            out[sid] = (name, lvl)
        return out

    def paragraphs(self) -> list[dict]:
        body = self.doc.find(W + "body")
        res = []
        for p in body.iter(W + "p"):
            ps = p.find(f"{W}pPr/{W}pStyle")
            sid = ps.get(W + "val", "") if ps is not None else ""
            name, lvl = self.styles.get(sid, (sid.lower(), None))
            ol = p.find(f"{W}pPr/{W}outlineLvl")
            if lvl is None and ol is not None and int(ol.get(W + "val", "9")) < 6:
                lvl = int(ol.get(W + "val")) + 1
            res.append({"text": ptext(p).strip(), "style": name, "level": lvl, "el": p})
        return res

    def hyperlinks(self) -> list[str]:
        rels = self.xml("word/_rels/document.xml.rels")
        if rels is None:
            return []
        return [r.get("Target", "") for r in rels.iter(REL + "Relationship")
                if r.get("TargetMode") == "External" and r.get("Target", "").startswith("http")]


def pdf_pages(path: Path) -> tuple[int | None, str]:
    try:
        from pypdf import PdfReader  # facultatif
        return len(PdfReader(str(path)).pages), "pypdf"
    except ImportError:
        pass
    except Exception as exc:  # PDF illisible
        return None, f"pypdf : {exc}"
    data = path.read_bytes()
    counts = [int(m) for m in re.findall(rb"/Type\s*/Pages\b[^>]*?/Count\s+(\d+)", data)]
    if counts:
        return max(counts), "lecture brute (/Count)"
    n = len(re.findall(rb"/Type\s*/Page\b", data))
    return (n or None), "lecture brute (/Page)"


def http_ok(url: str, timeout: int = 15) -> tuple[bool, str]:
    req = urllib.request.Request(url, headers={"User-Agent": UA}, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status < 400, str(r.status)
    except urllib.error.HTTPError as e:
        return False, str(e.code)
    except Exception as e:  # réseau absent, délai dépassé
        return False, type(e).__name__


def doi_exists(doi: str) -> tuple[bool | None, str]:
    url = "https://doi.org/api/handles/" + urllib.request.quote(doi, safe="/")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    try:
        with urllib.request.urlopen(req, timeout=15) as r:
            code = json.load(r).get("responseCode")
            return code == 1, f"responseCode {code}"
    except urllib.error.HTTPError as e:
        return (False if e.code == 404 else None), f"HTTP {e.code}"
    except Exception as e:
        return None, type(e).__name__


def citations(text: str) -> set[tuple[str, str]]:
    found: set[tuple[str, str]] = set()
    for m in PAREN_RE.finditer(text):
        for chunk in m.group(1).split(";"):
            for c in CHUNK_RE.finditer(chunk):
                found.add((fold(c.group(1)), c.group(2).replace(" ", "")))
    for m in NARR_RE.finditer(text):
        found.add((fold(m.group(1)), m.group(2).replace(" ", "")))
    return found


def entry_key(entry: str) -> tuple[str, str] | None:
    m = re.match(r"\s*(" + NAME + r"|[A-ZÀ-Þ][^.(]{1,80}?)[,.]", entry)
    y = re.search(r"\((" + YEAR + r")", entry)
    if not m or not y:
        return None
    return fold(m.group(1).strip()), y.group(1).replace(" ", "")


def run(args: argparse.Namespace) -> list[Ligne]:
    cfg = json.loads(Path(args.config).read_text(encoding="utf-8")) if args.config else {}
    out: list[Ligne] = []
    add = lambda *a: out.append(Ligne(*a))  # noqa: E731

    try:
        d = Docx(Path(args.livrable))
    except (zipfile.BadZipFile, KeyError, FileNotFoundError) as exc:
        return [Ligne("F0", "Fichier .docx lisible", "ÉCART", str(exc))]
    paras = d.paragraphs()
    heads = [p for p in paras if p["level"]]

    # Structure
    if not heads:
        add("S1", "Titres en styles de titre", "ÉCART", "aucun paragraphe en style Titre 1/Heading 1 : sommaire et navigation impossibles")
    else:
        jumps = [p["text"][:50] for a, p in zip(heads, heads[1:]) if p["level"] > a["level"] + 1]
        by = {}
        for p in heads:
            by[p["level"]] = by.get(p["level"], 0) + 1
        detail = ", ".join(f"niveau {k} : {v}" for k, v in sorted(by.items()))
        add("S1", "Titres en styles de titre", "ÉCART" if jumps else "OK",
            detail + (f" ; saut de niveau avant : {jumps[:3]}" if jumps else ""))
        empty = [i for i, p in enumerate(heads) if not p["text"]]
        if empty:
            add("S2", "Titres non vides", "ÉCART", f"{len(empty)} titre(s) vide(s)")
    for t in cfg.get("titres_obligatoires", []):
        ok = any(fold(p["text"]).lstrip("0123456789. ").startswith(fold(t)) for p in heads)
        add("S3", f"Titre obligatoire « {t} »", "OK" if ok else "ÉCART", "présent" if ok else "absent des titres")

    instr = instr_text(d.doc)
    has_toc = re.search(r"\bTOC\b", instr) is not None
    add("S4", "Sommaire automatique (champ TOC)", "OK" if has_toc else "ÉCART",
        "champ présent ; le mettre à jour avant l'export PDF" if has_toc else "aucun champ TOC : insérer une table des matières automatique")
    page_field = False
    for n in d.names:
        if re.match(r"word/(footer|header)\d*\.xml", n) and re.search(r"\bPAGE\b", instr_text(d.xml(n))):
            page_field = True
    add("S5", "Numéros de page (champ PAGE en en-tête ou pied)", "OK" if page_field else "ÉCART",
        "présent" if page_field else "aucun champ PAGE dans les en-têtes et pieds de page")

    seq = re.findall(r"\bSEQ\s+(\S+)", instr)
    seq_count = {k: seq.count(k) for k in sorted(set(seq))}
    drawings = len(list(d.doc.iter(W + "drawing")))
    tables = len(list(d.doc.find(W + "body").iter(W + "tbl")))
    fig = sum(v for k, v in seq_count.items() if fold(k).startswith("fig"))
    tab = sum(v for k, v in seq_count.items() if fold(k).startswith(("tab", "tableau")))
    st = "OK" if drawings <= fig else "À VÉRIFIER"
    add("S6", "Légendes numérotées automatiquement (champ SEQ)", st,
        f"légendes {seq_count or 'aucune'} ; images {drawings}, tableaux {tables} (logos et tableaux de mise en page n'ont pas besoin de légende)")
    if tab < tables and tables:
        add("S7", "Tableaux légendés", "À VÉRIFIER", f"{tables} tableau(x), {tab} légende(s) « Tableau »")

    # Propreté
    full = "\n".join(p["text"] for p in paras)
    for n in d.names:
        if re.match(r"word/(footer|header|footnotes|endnotes)\d*\.xml", n):
            full += "\n" + "\n".join(ptext(p) for p in d.xml(n).iter(W + "p"))
    hits = {r: full.count(r) for r in RESIDUS if r in full}
    add("P1", "Aucun résidu (renvoi cassé, TODO, [À COMPLÉTER]…)", "ÉCART" if hits else "OK", str(hits) if hits else "aucun")
    bad = {c: full.count(c) for c in cfg.get("chaines_interdites", []) if c in full}
    if cfg.get("chaines_interdites"):
        add("P2", "Chaînes interdites", "ÉCART" if bad else "OK", str(bad) if bad else "aucune")
    for c in cfg.get("chaines_obligatoires", []):
        add("P3", f"Mention obligatoire « {c} »", "OK" if c in full else "ÉCART", "présente" if c in full else "absente")
    com = d.xml("word/comments.xml")
    n_com = len(list(com.iter(W + "comment"))) if com is not None else 0
    n_rev = len(list(d.doc.iter(W + "ins"))) + len(list(d.doc.iter(W + "del")))
    add("P4", "Aucun commentaire restant", "ÉCART" if n_com else "OK", f"{n_com} commentaire(s)")
    add("P5", "Aucune marque de révision en attente", "ÉCART" if n_rev else "OK", f"{n_rev} insertion(s)/suppression(s) suivie(s)")

    core = d.xml("docProps/core.xml")
    creator = (core.findtext(DC + "creator") or "") if core is not None else ""
    lastmod = (core.findtext(CP + "lastModifiedBy") or "") if core is not None else ""
    if cfg.get("anonyme"):
        add("P6", "Métadonnées anonymes", "ÉCART" if creator or lastmod else "OK",
            "auteur ou dernier modificateur renseigné : Fichier > Informations > Inspecter le document" if creator or lastmod else "vides")
    elif cfg.get("auteur_attendu"):
        ok = creator == cfg["auteur_attendu"]
        add("P6", "Auteur dans les métadonnées", "OK" if ok else "ÉCART", "conforme" if ok else "différent de l'auteur attendu")
    else:
        add("P6", "Métadonnées (auteur)", "À VÉRIFIER", "auteur " + ("renseigné" if creator else "vide") + " ; vérifier qu'il n'expose pas un tiers")

    # Volume
    app = d.xml("docProps/app.xml")
    word_pages = app.findtext(EP + "Pages") if app is not None else None
    pages, source = None, ""
    if args.pdf:
        pages, source = pdf_pages(Path(args.pdf))
        source = f"PDF, {source}"
    elif word_pages and word_pages.isdigit():
        pages, source = int(word_pages), "valeur enregistrée par Word (approximative)"
    lo, hi = cfg.get("pages_min"), cfg.get("pages_max")
    if pages is None:
        add("V1", "Nombre de pages", "NON FAIT", "inconnu : fournir --pdf")
    elif lo or hi:
        ok = (lo is None or pages >= lo) and (hi is None or pages <= hi)
        st = ("OK" if ok else "ÉCART") if args.pdf else "À VÉRIFIER"
        add("V1", "Nombre de pages", st, f"{pages} page(s) ({source}) ; attendu {lo or '—'} à {hi or '—'}, "
            "vérifier ce que la consigne compte (souvent hors annexes et bibliographie)")
    else:
        add("V1", "Nombre de pages", "OK", f"{pages} page(s) ({source})")
    words = len(re.findall(r"\w+", full))
    add("V2", "Nombre de mots (texte, notes, en-têtes)", "OK", str(words))

    # Bibliographie
    titres = [fold(t) for t in cfg.get("titres_bibliographie", TITRES_BIBLIO)]
    bi = next((i for i, p in enumerate(paras) if p["level"] and fold(p["text"]).lstrip("0123456789. ") in titres), None)
    if bi is None:
        bi = next((i for i, p in enumerate(paras) if fold(p["text"]).lstrip("0123456789. ") in titres), None)
    entries: list[str] = []
    if bi is None:
        add("B1", "Section bibliographie trouvée", "ÉCART", f"aucun titre parmi {list(cfg.get('titres_bibliographie', TITRES_BIBLIO))}")
        body_text = full
    else:
        lvl = paras[bi]["level"] or 1
        for p in paras[bi + 1:]:
            if p["level"] and p["level"] <= lvl:
                break
            if p["text"] and not p["style"].startswith("toc"):
                entries.append(p["text"])
        body_text = "\n".join(p["text"] for p in paras[:bi] if not p["style"].startswith("toc"))
        mn = cfg.get("references_min")
        add("B1", "Entrées de bibliographie", "ÉCART" if mn and len(entries) < mn else "OK",
            f"{len(entries)} entrée(s)" + (f", minimum demandé {mn}" if mn else ""))
        keys = {k for k in (entry_key(e) for e in entries) if k}
        unparsed = [e[:60] for e in entries if not entry_key(e)]
        cited = citations(body_text)
        missing = sorted(f"{a} {y}" for a, y in cited if (a, y) not in keys)
        unused = sorted(f"{a} {y}" for a, y in keys if (a, y) not in cited)
        add("B2", "Chaque citation du texte a son entrée en bibliographie", "ÉCART" if missing else "OK",
            (f"sans entrée : {missing[:15]}" if missing else f"{len(cited)} citation(s) reconnue(s)") + " (repérage heuristique APA auteur-date)")
        add("B3", "Chaque entrée est citée dans le texte", "À VÉRIFIER" if unused else "OK",
            f"jamais citées : {unused[:15]}" if unused else "toutes citées")
        if unparsed:
            add("B4", "Entrées au format auteur-date lisible", "À VÉRIFIER", f"{len(unparsed)} entrée(s) non analysée(s), ex. {unparsed[:3]}")

    # DOI et liens
    links = d.hyperlinks()
    dois = sorted({m.group(0).rstrip(".,;") for m in DOI_RE.finditer(full + "\n" + "\n".join(links))})
    if not args.en_ligne:
        add("L1", "DOI résolus", "NON FAIT", f"{len(dois)} DOI trouvé(s) ; relancer avec --en-ligne")
        add("L2", "Liens externes accessibles", "NON FAIT", f"{len(links)} lien(s) ; relancer avec --en-ligne")
    else:
        bad_doi, unknown = [], []
        for doi in dois:
            ok, why = doi_exists(doi)
            if ok is False:
                bad_doi.append(f"{doi} ({why})")
            elif ok is None:
                unknown.append(f"{doi} ({why})")
        st = "ÉCART" if bad_doi else ("NON FAIT" if unknown and len(unknown) == len(dois) else ("À VÉRIFIER" if unknown else "OK"))
        add("L1", "DOI résolus", st, f"{len(dois)} DOI ; introuvables {bad_doi[:10]} ; non vérifiés {unknown[:5]}")
        dead = []
        for url in sorted(set(links))[:80]:
            ok, why = http_ok(url)
            if not ok:
                dead.append(f"{url} ({why})")
        add("L2", "Liens externes accessibles", "À VÉRIFIER" if dead else "OK",
            f"{len(set(links))} lien(s) ; en échec : {dead[:10]} (certains sites refusent les robots : ouvrir à la main)" if dead else f"{len(set(links))} lien(s) ouverts")

    # Blocs pour détecteur de similarité
    if args.blocs:
        outdir = Path(args.blocs)
        outdir.mkdir(parents=True, exist_ok=True)
        blocks, cur = [], ""
        for para in (p["text"] for p in paras[: bi if bi is not None else len(paras)] if p["text"] and not p["style"].startswith("toc")):
            if cur and len(cur) + len(para) + 1 > args.taille_bloc:
                blocks.append(cur)
                cur = ""
            cur = (cur + "\n" + para).strip() if len(para) <= args.taille_bloc else para[: args.taille_bloc]
        if cur:
            blocks.append(cur)
        for i, b in enumerate(blocks, 1):
            (outdir / f"bloc-{i:02d}.txt").write_text(b, encoding="utf-8")
        add("I1", "Blocs pour détecteur de similarité", "OK", f"{len(blocks)} fichier(s) ≤ {args.taille_bloc} caractères dans {outdir}")
    return out


def main() -> int:
    ap = argparse.ArgumentParser(description="Vérifie un livrable académique .docx (structure, propreté, volume, bibliographie, DOI).")
    ap.add_argument("livrable")
    ap.add_argument("--config", help="fichier JSON des consignes (voir l'en-tête du script)")
    ap.add_argument("--pdf", help="export PDF du livrable, pour compter les pages réelles")
    ap.add_argument("--en-ligne", action="store_true", help="résout les DOI (doi.org) et ouvre les liens externes")
    ap.add_argument("--blocs", help="dossier où écrire le texte découpé pour un détecteur de similarité")
    ap.add_argument("--taille-bloc", type=int, default=9500, help="taille maximale d'un bloc en caractères (défaut 9500)")
    ap.add_argument("--json", action="store_true", help="sortie JSON")
    args = ap.parse_args()
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    lignes = run(args)
    if args.json:
        print(json.dumps([asdict(l) for l in lignes], ensure_ascii=False, indent=2))
    else:
        print("| # | Contrôle | Statut | Détail |\n| --- | --- | --- | --- |")
        for l in lignes:
            print(f"| {l.id} | {l.controle} | {l.statut} | {l.detail.replace('|', '/')} |")
        n = {s: sum(l.statut == s for l in lignes) for s in ("OK", "ÉCART", "À VÉRIFIER", "NON FAIT")}
        print("\n" + " · ".join(f"{k} : {v}" for k, v in n.items()))
    return 1 if any(l.statut == "ÉCART" for l in lignes) else 0


if __name__ == "__main__":
    sys.exit(main())
