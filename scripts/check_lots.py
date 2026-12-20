#!/usr/bin/env python3
"""Contrôle du découpage en lots (skill orchestrateur).

Usage :
  python scripts/check_lots.py <dossier des lots>            # contrôle, code 1 si erreur
  python scripts/check_lots.py <dossier des lots> --vagues   # affiche l'ordre d'exécution et le parallélisme
  python scripts/check_lots.py <dossier des lots> --index    # écrit INDEX.md dans le dossier
  python scripts/check_lots.py <dossier> --skills-dir skills # dossier des skills (défaut : skills/ du dépôt)

Contrôles : champs obligatoires, skill existant (ou AUCUN, signalé), modèle petit|fort, 3 refs au plus,
1 à 5 fichiers écrits, dépendances connues et sans cycle, aucun fichier écrit en commun entre deux lots
qui peuvent tourner en même temps, sections Objectif / Contexte minimal / Réussite avec au moins une case.
Sans dépendance externe (pas de PyYAML).
"""
import argparse, re, sys
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
REQUIS = ["id", "titre", "skill", "depend_de", "parallele", "fichiers_ecrits", "modele"]
SECRET = re.compile(r"(api[_-]?key|secret|token|password)\s*[:=]\s*\S{6,}|-----BEGIN [A-Z ]*PRIVATE KEY", re.I)


def valeur(brut):
    brut = re.sub(r"\s+#.*$", "", brut.strip())
    if brut.startswith("[") and brut.endswith("]"):
        return [x.strip() for x in brut[1:-1].split(",") if x.strip()]
    if brut.lower() in ("true", "false"):
        return brut.lower() == "true"
    return brut


def lire_lot(chemin):
    """Retourne (entête dict, corps str) ou lève ValueError."""
    t = Path(chemin).read_text(encoding="utf-8")
    m = re.match(r"---\r?\n(.*?)\r?\n---\r?\n?(.*)", t, re.S)
    if not m:
        raise ValueError("entête --- absent ou mal fermé")
    meta = {}
    for ligne in m.group(1).splitlines():
        if not ligne.strip() or ligne.lstrip().startswith("#"):
            continue
        if ":" not in ligne:
            raise ValueError(f"ligne d'entête invalide : {ligne!r}")
        k, v = ligne.split(":", 1)
        meta[k.strip()] = valeur(v)
    return meta, m.group(2)


def charger(dossier):
    lots, erreurs = {}, []
    for f in sorted(Path(dossier).glob("[0-9][0-9]-*.md")):
        try:
            meta, corps = lire_lot(f)
        except ValueError as e:
            erreurs.append(f"{f.name} : {e}")
            continue
        meta["_fichier"], meta["_corps"] = f.name, corps
        i = str(meta.get("id", ""))
        if i in lots:
            erreurs.append(f"{f.name} : id {i} en double")
        lots[i] = meta
    return lots, erreurs


def accessibles(lots):
    """Pour chaque id, l'ensemble de ses ancêtres (dépendances directes ou indirectes)."""
    memo = {}
    def anc(i, pile=()):
        if i in memo:
            return memo[i]
        res = set()
        for d in lots[i].get("depend_de", []) if isinstance(lots[i].get("depend_de"), list) else []:
            if d in lots and d not in pile:
                res |= {d} | anc(d, pile + (i,))
        memo[i] = res
        return res
    return {i: anc(i) for i in lots}


def cycle(lots):
    etat = {}
    def visite(i):
        etat[i] = 1
        for d in lots[i].get("depend_de", []):
            if d in lots:
                if etat.get(d) == 1 or (d not in etat and visite(d)):
                    return True
        etat[i] = 2
        return False
    return any(i not in etat and visite(i) for i in lots)


def vagues(lots):
    """Niveaux d'exécution : un lot est dans la vague qui suit celle de sa dernière dépendance."""
    niv = {}
    def n(i):
        if i not in niv:
            niv[i] = 1 + max([n(d) for d in lots[i]["depend_de"] if d in lots] or [0])
        return niv[i]
    for i in lots:
        n(i)
    return niv


def controle(dossier, skills_dir=None):
    skills_dir = Path(skills_dir) if skills_dir else RACINE / "skills"
    lots, err = charger(dossier)
    avert = []
    if not lots and not err:
        err.append("aucun lot trouvé (fichiers NN-nom.md attendus)")
    for i, l in lots.items():
        f = l["_fichier"]
        for k in REQUIS:
            if k not in l or l[k] in ("", None):
                if k in ("depend_de",) and l.get(k) == []:
                    continue
                if l.get(k) == []:
                    if k == "fichiers_ecrits":
                        err.append(f"{f} : fichiers_ecrits vide")
                    continue
                err.append(f"{f} : champ « {k} » manquant")
        if not isinstance(l.get("depend_de", []), list):
            err.append(f"{f} : depend_de doit être une liste")
        if not isinstance(l.get("fichiers_ecrits", []), list):
            err.append(f"{f} : fichiers_ecrits doit être une liste")
        if not isinstance(l.get("parallele", False), bool):
            err.append(f"{f} : parallele doit être true ou false")
        if not re.fullmatch(r"\d{2}", i) or not f.startswith(i + "-"):
            err.append(f"{f} : id « {i} » doit être sur deux chiffres et égal au préfixe du fichier")
        sk = l.get("skill")
        if sk == "AUCUN":
            avert.append(f"{f} : skill AUCUN, à remonter au modèle fort")
        elif sk and not (skills_dir / str(sk) / "SKILL.md").exists():
            err.append(f"{f} : skill « {sk} » introuvable dans {skills_dir}")
        if l.get("modele") not in ("petit", "fort", None, ""):
            err.append(f"{f} : modele doit être petit ou fort")
        if len(l.get("refs", [])) > 3:
            err.append(f"{f} : plus de 3 refs")
        nf = l.get("fichiers_ecrits", [])
        if isinstance(nf, list) and len(nf) > 5:
            err.append(f"{f} : {len(nf)} fichiers écrits (5 au plus), couper le lot")
        for fe in nf if isinstance(nf, list) else []:
            if fe.startswith("/") or ".." in Path(fe).parts or re.match(r"^[A-Za-z]:", fe):
                err.append(f"{f} : chemin écrit non relatif « {fe} »")
        for d in l.get("depend_de", []) if isinstance(l.get("depend_de"), list) else []:
            if d not in lots:
                err.append(f"{f} : dépendance « {d} » inconnue")
            if d == i:
                err.append(f"{f} : dépend de lui-même")
        corps = l["_corps"]
        for sect in ("Objectif", "Contexte minimal", "Réussite"):
            if not re.search(rf"^{sect}\s*:", corps, re.M):
                err.append(f"{f} : section « {sect} » absente")
        if not re.search(r"^- \[ \] \S", corps, re.M):
            err.append(f"{f} : aucun critère de réussite (- [ ] …)")
        ctx = re.search(r"^Contexte minimal\s*:(.*?)(?=^\S[^\n]*:|\Z)", corps, re.M | re.S)
        if ctx and len([x for x in ctx.group(1).splitlines() if x.strip()]) > 25:
            avert.append(f"{f} : contexte de plus de 25 lignes, à réduire")
        if SECRET.search(corps):
            err.append(f"{f} : secret probable dans le lot [REDACTED]")
        if "--prod" in corps and "netlify" in corps.lower() and l.get("modele") != "fort":
            err.append(f"{f} : mise en production confiée à un petit modèle")
    if lots and not err:
        if cycle(lots):
            err.append("cycle dans les dépendances")
    if lots and not err:
        anc = accessibles(lots)
        ids = sorted(lots)
        for a in range(len(ids)):
            for b in range(a + 1, len(ids)):
                x, y = ids[a], ids[b]
                if x in anc[y] or y in anc[x]:
                    continue
                commun = set(lots[x]["fichiers_ecrits"]) & set(lots[y]["fichiers_ecrits"])
                if commun:
                    err.append(f"lots {x} et {y} : fichiers écrits en commun sans dépendance ({', '.join(sorted(commun))})")
        for i, l in lots.items():
            if l["parallele"] and not any(
                j != i and i not in anc[j] and j not in anc[i] for j in lots):
                avert.append(f"{l['_fichier']} : marqué parallèle mais aucun lot ne peut tourner en même temps")
    return lots, err, avert


def rapport_vagues(lots):
    niv = vagues(lots)
    out = []
    for n in sorted(set(niv.values())):
        membres = sorted(i for i in niv if niv[i] == n)
        out.append(f"Vague {n} : " + ", ".join(f"{i}{' [P]' if lots[i]['parallele'] else ''}" for i in membres))
    return out


def index_md(lots):
    niv = vagues(lots)
    lignes = ["# Index des lots", "", "Généré par scripts/check_lots.py --index. Ne pas modifier à la main.", "",
              "| Vague | Lot | Titre | Skill | Modèle | Parallèle | Dépend de |", "| --- | --- | --- | --- | --- | --- | --- |"]
    for i in sorted(lots, key=lambda k: (niv[k], k)):
        l = lots[i]
        lignes.append(f"| {niv[i]} | {i} | {l['titre']} | `{l['skill']}` | {l['modele']} | {'[P]' if l['parallele'] else ''} | {', '.join(l['depend_de'])} |")
    return "\n".join(lignes) + "\n"


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("dossier")
    ap.add_argument("--skills-dir")
    ap.add_argument("--vagues", action="store_true")
    ap.add_argument("--index", action="store_true")
    a = ap.parse_args(argv)
    lots, err, avert = controle(a.dossier, a.skills_dir)
    for w in avert:
        print("avertissement :", w)
    for e in err:
        print("ERREUR :", e)
    if err:
        return 1
    if a.vagues:
        print("\n".join(rapport_vagues(lots)))
    if a.index:
        (Path(a.dossier) / "INDEX.md").write_text(index_md(lots), encoding="utf-8")
        print(f"INDEX.md écrit ({len(lots)} lots)")
    print(f"{len(lots)} lots, aucune erreur.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
