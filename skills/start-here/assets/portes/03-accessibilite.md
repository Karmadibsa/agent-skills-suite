# Porte 3 : accessibilité

Vise WCAG 2.2 niveau AA. Skill : `ux-ui-design`, fiche 04 ; outils : `qa-perf-observability`, fiche 05.

**Un score automatique de 100 ne prouve pas l'accessibilité.** Les outils ne voient qu'une partie des problèmes. À jouer sur chaque page type **et chaque état** : menu ouvert, fenêtre ouverte, erreurs affichées.

Statuts, preuves et dérogations : fiche `portes-par-etape` de `start-here`. Sans objet : seulement avec une preuve.

Niveau module : AC1, AC2, AC3, AC4, AC7, AC8, AC10, AC11, AC12, AC13, AC14, AC15, AC16, AC18, AC20, AC21, AC22, AC25, AC27

## A. Contrôles automatiques

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC1 | [Auto] | Oui | axe-core ou équivalent : aucune violation, ou chaque reste est expliqué. | Rapport par page et par état |
| AC2 | [Auto] | Oui | Contraste du texte : 4,5:1, ou 3:1 à partir de 24 px (18,66 px en gras). Critère 1.4.3. | Mesures sur le rendu, tous thèmes |
| AC3 | [Auto] | Oui | Contraste de 3:1 pour les contours utiles, les icônes porteuses de sens et le focus. Critère 1.4.11. | Mesures |
| AC4 | [Auto] | Oui | Cibles d'au moins 24 × 24 px, ou exception prévue par le critère 2.5.8. | Relevé des dimensions |
| AC5 | [Auto] | Oui | Langue déclarée, titre de page unique, zoom jamais bloqué. Critères 3.1.1, 2.4.2, 1.4.4. | HTML des pages |
| AC6 | [Auto] | (conseillé) | Actions principales au toucher : 44 px environ. Convention, pas une exigence AA. | Relevé des dimensions |

## B. Structure et noms

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC7 | [Relecture] | Oui | Titres dans un ordre logique et repères `header`, `nav`, `main`, `footer`. Critères 1.3.1, 2.4.6. | Plan des titres |
| AC8 | [Relecture] | Oui | Vrais liens pour aller, vrais boutons pour agir, chacun avec un nom clair qui contient le texte visible. Critères 4.1.2, 2.5.3. | Arbre d'accessibilité |
| AC9 | [Relecture] | Oui | Images : texte qui donne l'information ou la fonction ; vide si décoratif. Critère 1.1.1. | Tableau image → texte |
| AC10 | [Relecture] | Oui | Le sens ne dépend jamais de la seule couleur. Critère 1.4.1. | Capture en gris |

## C. Clavier et composants

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC11 | [Relecture] | Oui | Tout le parcours se fait au clavier, dans un ordre logique et sans piège. Critères 2.1.1, 2.1.2, 2.4.3. | Journal du parcours |
| AC12 | [Relecture] | Oui | Le focus est toujours visible, jamais caché par une barre fixe. Critères 2.4.7, 2.4.11. | Captures du focus |
| AC13 | [Relecture] | Oui | Fenêtre : focus à l'intérieur, Échap ferme, retour au bouton d'origine. | Essai aller et retour |
| AC14 | [Relecture] | Oui | Menus, onglets et listes : comportement clavier attendu, état annoncé. | Essai et attributs d'état |
| AC15 | [Relecture] | Oui | Tout glisser ou geste complexe a une alternative simple. Critères 2.5.1, 2.5.7. | Alternative montrée |
| AC16 | [Relecture] | Oui | Les changements sans rechargement sont annoncés sans voler le focus. Critère 4.1.3. | Zone d'annonce et essai |
| AC17 | [Relecture] | Oui | Lien d'évitement utilisable, ou autre moyen de sauter les blocs répétés. Critère 2.4.1. | Essai clavier |

## D. Formulaires

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC18 | [Relecture] | Oui | Libellé visible et relié, format attendu dit avant la saisie. Critères 3.3.2, 1.3.1. | HTML et capture |
| AC19 | [Auto] | Oui | Champs personnels avec `autocomplete` adapté. Critère 1.3.5. | HTML |
| AC20 | [Relecture] | Oui | Erreur en texte, reliée au champ, avec la correction. La saisie est conservée. Critères 3.3.1, 3.3.3. | Essai d'erreur |
| AC21 | [Relecture] | Oui | Une information déjà donnée n'est pas redemandée ; la connexion accepte collage et gestionnaire de mots de passe. Critères 3.3.7, 3.3.8. | Parcours |

## E. Lecture et mouvement

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC22 | [Relecture] | Oui | À 320 px de large, rien n'oblige à défiler dans les deux sens, hors tableau ou carte. Critère 1.4.10. | Captures |
| AC23 | [Relecture] | Oui | À 200 % et avec un texte plus espacé, rien n'est perdu ni coupé. Critères 1.4.4, 1.4.12. | Captures |
| AC24 | [Relecture] | Oui | Portrait et paysage fonctionnent. Critère 1.3.4. | Captures |
| AC25 | [Auto] | Oui | Mouvement réduit demandé : tout le contenu reste présent, sans animation non essentielle. | Essai émulé |
| AC26 | [Relecture] | Oui | Tout mouvement automatique de plus de 5 s peut être arrêté, aucun clignotement au-delà de 3 par seconde. Critères 2.2.2, 2.3.1. | Observation |
| AC30 | [Relecture] | Oui | Vidéo et son : sous-titres, transcription ou alternative selon le contenu, pas de son imposé. Critères 1.2.x, 1.4.2. | Lecteur et fichiers |

## F. Personnes et obligations

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| AC27 | [Responsable] | Oui | Le parcours principal est essayé avec un lecteur d'écran réel. Sinon le point reste ouvert. | Outil, navigateur, résultat |
| AC28 | [Responsable] | Oui | L'obligation légale du service est qualifiée (`legal-compliance`, fiches 00 et 04). | Décision et source |
| AC29 | [Relecture] | Oui | Si une déclaration est due, elle décrit l'état réel et donne un contact. Jamais « conforme » sans audit. | Page publiée |

## Limites

L'arbre d'accessibilité et les essais au clavier ne remplacent pas une personne qui utilise un lecteur d'écran. Cette liste ne remplace pas un audit RGAA complet. Référence : [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
