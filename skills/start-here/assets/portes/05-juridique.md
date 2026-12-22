# Porte 5 : juridique et données

Contrôles techniques et documentaires pour un site ou une application en France et dans l'Union européenne. Skill : `legal-compliance`.

**Ce n'est pas un conseil juridique.** Tout vert ne prouve pas la conformité. Relire les sources officielles des fiches 00 à 06 avant publication.

Statuts, preuves et dérogations : fiche `portes-par-etape` de `start-here`. Sans objet : seulement avec une preuve.

Niveau module : JU2, JU3, JU9, JU11, JU12, JU13, JU16, JU17, JU19, JU20, JU21, JU22, JU34, JU38

## A. Qualifier

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU1 | [Responsable] | Oui | Le statut de l'éditeur, le public et la présence d'une vente sont déclarés par le responsable. | Déclaration datée |
| JU2 | [Relecture] | Oui | Chaque obligation est applicable, non applicable ou à confirmer, avec sa source. | Matrice des obligations |
| JU3 | [Auto] | Oui | Inventaire réel : données, formulaires, traceurs, contenus intégrés, domaines appelés. | Code, `audit_url.py`, `recette-cookies.mjs` |
| JU4 | [Responsable] | Oui | Santé, mineurs, données sensibles, place de marché, abonnement ou vente internationale : un professionnel est consulté. | Nom et date, ou preuve de non-concerné |

## B. Mentions légales

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU5 | [Auto] | Oui | La page existe, se lit sans JavaScript et reste accessible depuis toutes les pages. | Parcours des liens |
| JU6 | [Relecture] | Oui | Identité, contact, publication et immatriculation correspondent au statut déclaré. | Page et déclaration |
| JU7 | [Relecture] | Oui | L'hébergeur affiché est celui réellement utilisé. | Configuration et page |
| JU8 | [Auto] | Oui | Aucun champ vide, texte provisoire ou donnée inventée. | Recherche dans le build |

## C. Données personnelles

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU9 | [Relecture] | Oui | Chaque donnée a une finalité, une base légale, une durée et des destinataires. | Registre |
| JU10 | [Auto] | Oui | La politique de confidentialité est accessible et porte une date. | Page |
| JU11 | [Relecture] | Oui | Elle correspond au code et aux outils réels, dans les deux sens. | Tableau inventaire → texte |
| JU12 | [Relecture] | Oui | Chaque formulaire ne demande que le nécessaire et informe à cet endroit. | Capture |
| JU13 | [Auto] | Oui | Aucun consentement précoché ; la publicité est séparée du service. | État initial des cases |
| JU14 | [Responsable] | Oui | La demande d'accès ou d'effacement arrive à quelqu'un et peut être traitée. | Essai réel |
| JU15 | [Relecture] | Oui | Sous-traitants et transferts hors de l'Union sont listés avec leurs garanties. | Contrats ou références |
| JU16 | [Relecture] | Oui | Les durées annoncées sont appliquées : suppression, sauvegardes, journaux. | Code ou procédure |
| JU17 | [Relecture] | Oui | Aucun nom, contenu ou jeton personnel dans les journaux, adresses et outils de mesure. | Extraits masqués |
| JU18 | [Relecture] | Oui | Une procédure existe en cas de fuite, avec la règle des 72 heures quand la notification est due. | Document |

## D. Cookies et traceurs

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU19 | [Auto] | Oui | Avant tout choix, rien de soumis au consentement n'est déposé, lu ou appelé. | Relevé en navigateur neuf |
| JU20 | [Auto] | Oui | Après refus et rechargement, toujours rien, et le choix n'est pas redemandé aussitôt. | Relevé |
| JU21 | [Auto] | Oui | Accord, accord partiel et retrait agissent réellement. | Relevé des trois situations |
| JU22 | [Relecture] | Oui | Refuser est aussi simple et visible qu'accepter ; finalités et partenaires présentés avant le choix. | Captures |
| JU23 | [Relecture] | Oui | Chaque exemption a une raison et une configuration vérifiées. | Inventaire des traceurs |
| JU24 | [Relecture] | Oui | Sans traceur soumis au consentement, pas de bandeau inutile. | Relevé |
| JU25 | [Relecture] | Oui | Le bandeau fonctionne au clavier, à 320 px et à 200 %. | Essai |

## E. Comptes, contenus et vente

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU26 | [Relecture] | Oui | Contenus publiés par le public : signalement et contact existent, obligations examinées. | Parcours et matrice |
| JU27 | [Responsable] | Oui | Vente : les CGV et le tunnel ont été relus par un professionnel. | Nom, date, retour |
| JU28 | [Relecture] | Oui | Avant de payer : vendeur, produit, prix total, frais, délais et droit de rétractation. | Captures |
| JU29 | [Relecture] | Oui | Le bouton final annonce clairement l'obligation de paiement ; aucune option payante précochée. | Capture |
| JU30 | [Relecture] | Oui | Rétractation (dont la fonction « renoncer au contrat ici » dans l'interface, si le droit existe), garanties, livraison et remboursement suivent la règle applicable et ses exceptions. | Texte et source |
| JU31 | [Responsable] | Oui | Vente aux consommateurs : un médiateur réel est désigné et affiché. | Adhésion et page |
| JU32 | [Auto] | Oui | La confirmation arrive sur un support durable, avec la version des conditions acceptée. | Message de test |
| JU33 | [Relecture] | Oui | Abonnement : résiliation en ligne accessible et réellement prise en compte. | Essai |

## F. Images, droits et accessibilité

| ID | Type | Bloc. | Critère | Preuve attendue |
| --- | --- | --- | --- | --- |
| JU34 | [Relecture] | Oui | Personne reconnaissable : accord ou autre fondement écrit, usage prévu et retrait possible. | Tableau image → accord |
| JU35 | [Responsable] | Oui | Mineur reconnaissable : autorisation des titulaires de l'autorité parentale, sinon pas de publication. | Autorisation |
| JU36 | [Relecture] | Oui | Textes, photos, polices, icônes et code : droit d'usage connu. | Licences |
| JU37 | [Auto] | (conseillé) | Les photos publiées ne contiennent ni position ni donnée d'appareil. | Relevé des métadonnées |
| JU38 | [Relecture] | Oui | L'obligation d'accessibilité est qualifiée et la page due est publiée. | Porte 3, points AC28 et AC29 |
| JU39 | [Responsable] | Oui | Les points à faire valider sont listés avec la personne qui doit le faire. | Liste datée |

## Limites

Le choix d'une base légale, la validité d'une clause et une situation particulière relèvent d'un professionnel du droit. Une règle vue ici sans source officielle relue reste « à confirmer ».
