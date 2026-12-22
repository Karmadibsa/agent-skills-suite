# 01 — Sauvegarde et restauration testée

Une sauvegarde n'est prouvée qu'après une restauration relue [N4]. Travailler sur des copies : ne jamais restaurer par-dessus la base en service sans accord explicite et sans copie de son état actuel.

## 1. Décider avant de copier

| Question | À écrire |
| --- | --- |
| Quoi ? | Base, fichiers d'utilisateurs, configuration. Les secrets et clés de chiffrement se gardent à part : sans la clé, une sauvegarde chiffrée est perdue |
| Perte acceptable ? | Ex. 24 h : cela fixe la fréquence |
| Indisponibilité acceptable ? | Ex. 4 h : cela fixe la méthode de restauration |
| Où ? | Une copie hors de la machine et hors du même compte, chiffrée si elle contient des données personnelles |
| Combien de temps ? | Durée et purge ; une donnée effacée à la demande revient avec une vieille sauvegarde : la réeffacer après restauration |

## 2. SQLite

Copier le fichier `.db` à la main pendant que l'application écrit peut donner une copie incomplète (journal WAL). Utiliser l'API de sauvegarde ou [`VACUUM INTO`](https://www.sqlite.org/lang_vacuum.html). Script Python, sans dépendance :

```python
# sauvegarde_sqlite.py <base> <copie>
import sqlite3, sys
from pathlib import Path

source, copie = Path(sys.argv[1]), Path(sys.argv[2])
if not source.is_file() or copie.exists():
    sys.exit("Base introuvable, ou copie déjà présente : rien n'est écrit.")

def etat(db):
    tables = [r[0] for r in db.execute("SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%'")]
    return {t: db.execute(f'SELECT COUNT(*) FROM "{t}"').fetchone()[0] for t in tables}

src = sqlite3.connect(source)
src.execute("VACUUM INTO ?", (str(copie),))
dst = sqlite3.connect(copie)
integrite = dst.execute("PRAGMA integrity_check").fetchone()[0]
print("intégrité :", integrite)
print("source :", etat(src))
print("copie  :", etat(dst))
sys.exit(0 if integrite == "ok" and etat(src) == etat(dst) else 1)
```

Code 1 pendant que l'application écrit : des lignes ont pu arriver entre les deux comptages ; recommencer application arrêtée. **Restaurer** : arrêter l'application, mettre de côté la base actuelle avec ses fichiers `-wal` et `-shm`, poser la copie à sa place sans reprendre les anciens `-wal`, relancer, rejouer le parcours critique.

## 3. PostgreSQL

```bash
pg_dump -Fc -d "$DATABASE_URL" -f sauvegarde.dump       # export cohérent, sans bloquer lectures ni écritures
createdb essai_restauration                             # base vide, jamais celle de production
pg_restore --no-owner --exit-on-error -d essai_restauration sauvegarde.dump
psql -d essai_restauration -c "SELECT count(*) FROM <table_critique>"
```

La [documentation](https://www.postgresql.org/docs/current/app-pgdump.html) précise que `pg_dump` n'est en général pas la bonne méthode pour la sauvegarde régulière d'une base de production : utiliser celle de l'hébergeur (instantanés, restauration à un instant donné) et vérifier sa durée de conservation sur son offre. Garder un export `pg_dump` hors du compte reste utile.

## 4. Fichiers d'utilisateurs

Copier le dossier ou le stockage objet à la même heure que la base, puis comparer nombre de fichiers et taille, et ouvrir quelques fichiers référencés par la base.

## 5. Essai de restauration

À faire une fois à la mise en place, puis à fréquence fixée (mensuelle pour un service en production) :

1. Partir de la copie conservée hors site, pas de celle de la machine.
2. Restaurer dans un environnement séparé.
3. Vérifier : intégrité, nombres de lignes des tables critiques, date de la dernière ligne, parcours principal dans l'application.
4. Noter dans `docs/HANDOFF.md` : date, copie utilisée, durée de bout en bout, écart de données, problèmes. Sans cette ligne, l'essai est « Non fait ».

### Sauvegarde manuelle avec rappel (option, retour terrain LunAndRun, novembre 2026)

Quand le propriétaire refuse d'automatiser les sauvegardes (par exemple pour ne confier aucune clé à un service) :

- sauvegarde manuelle tous les 1 à 2 mois, procédure écrite pas à pas ;
- rappel visible par le propriétaire seul après 2 mois sans sauvegarde, avec un bouton « J'ai fait une sauvegarde » qui enregistre la date ;
- un essai de restauration au moins une fois.

Dire la limite : le risque d'oubli est réel ; la sauvegarde automatique reste préférable quand elle est acceptable.
