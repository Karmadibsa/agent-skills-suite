---
id: 04
titre: Footer et pages légales
skill: legal-compliance
refs: [footers/footer-legal-complet]
depend_de: [01]
parallele: true
fichiers_ecrits: [src/partials/footer.html, src/legal/mentions-legales.md, src/legal/politique-confidentialite.md]
modele: fort
---
Objectif : footer avec liens légaux et pages générées depuis les paramètres du site.
Contexte minimal :
- Paramètres : socle/site.params.example.json (valeurs fictives).
- Pas de compte client, pas de cookie de mesure, un formulaire de contact.
- Générer avec scripts/check_legal.py --render.
À lire : fiches mentions légales et confidentialité du skill.
Réussite :
- [ ] `python scripts/check_legal.py socle/site.params.example.json --exemple` sans erreur
- [ ] aucun champ légal vide
Hors périmètre : validité juridique finale, qui revient au responsable.
Si bloqué : écrire BLOQUE.md et s'arrêter.
