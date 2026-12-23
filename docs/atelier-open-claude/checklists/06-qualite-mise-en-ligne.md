# Porte 6 : qualité et mise en ligne

Dernière porte. Skill : `release-deployment`. Valable pour tout hébergeur : utiliser les commandes du projet.

La fin d'un lot se vérifie avec l'`orchestrateur`. Les sujets des portes 2 à 5 ne sont pas recontrôlés ici : seul leur résultat compte (ML1).

Statuts, preuves et dérogations : fiche `portes-par-etape` de `start-here`. Sans objet : seulement avec une preuve.

Niveau module : ML2, ML3, ML4, ML5, ML6, ML7, ML10, ML12, ML13, ML14, ML15, ML29, ML31, ML33, ML35, ML36, ML37, ML39

Après publication : ML34, ML35, ML36, ML37, ML38, ML39

## A. Version candidate

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML1 | [Relecture] | Oui | Les portes utiles au projet sont franchies, ou chaque dérogation est datée et signée. | États des portes |
| ML2 | [Auto] | Oui | Tests, analyse du code et build réussissent sur la version exacte à publier. | Commandes, codes de sortie, commit |
| ML3 | [Auto] | Oui | L'installation suit le fichier de verrouillage, sans modification locale. | Installation neuve et état Git |
| ML4 | [Relecture] | Oui | Chaque critère d'acceptation livré a une preuve ; chaque bug corrigé a un test ou une raison. | Tableau critère → preuve |
| ML5 | [Relecture] | Oui | Le changement ne contient rien d'étranger à la demande. | Relecture du diff |
| ML6 | [Auto] | Oui | Aucun secret dans le code, l'historique publié, le build ou les journaux. | Recherche masquée |
| ML7 | [Auto] | Oui | Failles connues des dépendances examinées : corrigées, ou jugées non atteignables avec une raison. | Rapport et décision |
| ML8 | [Auto] | Oui | Le dossier publié ne contient ni configuration privée, ni sauvegarde, ni donnée de test. | Liste des fichiers |

## B. Prévisualisation

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML9 | [Auto] | Oui | La prévisualisation n'est pas indexable et ne touche aucune donnée réelle sans accord. | En-tête et configuration |
| ML10 | [Relecture] | Oui | Les parcours principaux vont au bout, échecs et retours compris. | Journal ou vidéo |
| ML11 | [Auto] | Oui | Aucun lien interne cassé ; une adresse inconnue répond réellement 404. | Relevé, `audit_url.py` |
| ML12 | [Auto] | Oui | Aucune erreur inattendue dans la console ou le réseau. | Journal |
| ML13 | [Relecture] | Oui | Les états prévus ont été déclenchés : vide, erreur, hors ligne, accès refusé, session expirée. | Tableau de couverture |
| ML14 | [Relecture] | Oui | Les droits sont vérifiés côté serveur, avec un compte autorisé et un compte refusé. | Réponses des deux essais |
| ML15 | [Responsable] | Oui | Une personne essaie sur un ordinateur et sur un téléphone. | Accord ou retours |

## C. Sécurité en ligne

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML16 | [Auto] | Oui | HTTPS partout : redirection en un saut, certificat valide et renouvelé, aucun contenu mixte. | Relevé |
| ML17 | [Auto] | Oui | Politique de contenu, `nosniff`, protection contre les cadres et référent adaptés au site. | En-têtes |
| ML18 | [Relecture] | Oui | HSTS augmenté par étapes ; `preload` seulement sur décision du propriétaire. | En-tête et décision |
| ML19 | [Auto] | Oui | Cookies de session avec `Secure`, `HttpOnly` et `SameSite`. | En-tête reçu |
| ML20 | [Relecture] | Oui | Formulaires et fonctions : entrées contrôlées, débit limité, erreurs sans détail interne. | Essais et code |
| ML21 | [Relecture] | Oui | Clés et accès au strict nécessaire, différents entre test et production. | Noms des variables, jamais les valeurs |

## D. Être trouvé et partagé

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML22 | [Auto] | Oui | Pages publiques : contenu lisible dans le HTML, titre et description propres. | Relevé |
| ML23 | [Auto] | Oui | `noindex`, `robots.txt`, adresses canoniques et plan de site disent la même chose. | Relevé |
| ML24 | [Auto] | Oui | Refonte : chaque ancienne adresse utile mène directement à la nouvelle. | Table testée |
| ML25 | [Relecture] | Oui | Données structurées fidèles à ce qui est visible. | Comparaison |
| ML26 | [Relecture] | (conseillé) | L'aperçu de partage a un titre, un texte et une image corrects. | Aperçu |
| ML27 | [Responsable] | Oui | La position envers les robots d'IA est choisie et appliquée. | Décision et `robots.txt` |
| ML28 | [Relecture] | Oui | Aucun texte provisoire, faux avis, chiffre sans source ou promesse invérifiable. | Relecture |

## E. Revenir en arrière

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML29 | [Relecture] | Oui | Le retour arrière est écrit : version, commande, durée, personne. | Procédure |
| ML30 | [Relecture] | Oui | Il a été essayé hors production. | Compte rendu |
| ML31 | [Relecture] | Oui | Données : sauvegarde faite et restauration essayée avant toute migration. | Preuve de restauration |
| ML32 | [Relecture] | Oui | Version, notes et état du projet sont à jour. | Journal, numéro, passation |
| ML33 | [Responsable] | Oui | Une personne autorise la mise en ligne de cette version. | Accord daté, commit |

## F. Juste après

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| ML34 | [Auto] | Oui | La version en ligne est bien celle autorisée. | Empreinte ou numéro |
| ML35 | [Auto] | Oui | Pages, en-têtes et parcours principaux sont rejoués sur la vraie adresse. | Relevé de production |
| ML36 | [Auto] | Oui | Les traceurs sont recontrôlés en production, avant le choix. | Relevé |
| ML37 | [Relecture] | Oui | Quelqu'un est prévenu en cas de panne, et sait où regarder. | Alerte essayée |
| ML38 | [Relecture] | (conseillé) | Les mesures de départ sont gardées pour comparer plus tard. | Fichiers datés |
| ML39 | [Responsable] | Oui | La production est regardée et confirmée. | Accord daté |

## Limites

Cette porte ne donne à une IA aucun droit de publier. Sans accord ML33, préparer et s'arrêter. Échec grave juste après la mise en ligne : appliquer le retour arrière, puis suivre `maintenance-incident`.
