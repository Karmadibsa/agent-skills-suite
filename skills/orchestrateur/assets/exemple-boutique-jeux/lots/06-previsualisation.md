---
id: 06
titre: Prévisualisation Netlify
skill: release-deployment
refs: []
depend_de: [05]
parallele: false
fichiers_ecrits: [netlify.toml]
modele: fort
---
Objectif : préparer la prévisualisation (brouillon) ; la production attend le oui du responsable.
Contexte minimal :
- Hébergement 0 €/mois.
- Jamais de mise en production sans validation du responsable.
- Modèle de configuration : socle/netlify.toml.proposition.
À lire : fiche déploiement du skill.
Réussite :
- [ ] netlify.toml présent, commande de build = verify puis build
- [ ] aucune commande de production lancée
Hors périmètre : déploiement en production.
Si bloqué : écrire BLOQUE.md et s'arrêter.
