# Politique de sécurité

## Signaler une faille

**N'ouvrez pas d'issue publique.** Utilisez le [signalement privé](https://github.com/Karmadibsa/agent-skills-suite/security/advisories/new) : onglet **Security** du dépôt, puis **Report a vulnerability**. Un compte GitHub est nécessaire. Seules les personnes qui maintiennent le dépôt lisent le message.

Indiquez si possible :
- le fichier ou la page concernée ;
- les étapes pour reproduire le problème ;
- ce qu'une personne malveillante pourrait en faire.

N'envoyez ni mot de passe, ni clé, ni donnée personnelle réelle.

## Ce qui nous intéresse

- Un skill ou une fiche qui pousse une IA vers une action dangereuse : fuite de secret, suppression, code vulnérable.
- Un script ou un hook (`scripts/`, `skills/*/assets/`) qui exécute du code non prévu ou se laisse contourner. Les limites déjà connues des hooks sont écrites dans la [fiche des portes](skills/start-here/references/portes-par-etape.md).
- Une faille du site (`website/`), d'un composant ou d'un squelette à copier.
- Un défaut des contrôles automatiques (`.github/workflows/`).

Une erreur de contenu ou un affichage cassé sans risque de sécurité : une [issue publique](https://github.com/Karmadibsa/agent-skills-suite/issues) convient.

## Versions suivies

Seule la version actuelle de la branche `main` reçoit des corrections. Si vous avez copié un skill, un hook ou un composant, reprenez la version à jour.

## Réponse

Le projet est maintenu sur du temps libre, sans délai garanti. L'objectif est de répondre sous deux semaines et de traiter les failles graves en premier. Merci d'attendre la correction avant de publier les détails.
