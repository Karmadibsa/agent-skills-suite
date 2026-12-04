# 02 — Identité et vie privée : aucune vraie personne

Statut : référentiel Données synthétiques · Skill : synthetic-data. Sources au §7.

## 1. Le principe

Un jeu fictif ne contient **aucune donnée réelle recopiée** et ne décrit **aucune personne réelle** : ni le propriétaire du projet, ni un client, ni un collègue, ni une célébrité. Pas d'export de production « nettoyé » pour une démo, pas de relevé bancaire personnel « juste pour avoir des libellés réalistes ».

Raisons : une donnée personnelle utilisée hors de sa finalité viole le principe de limitation des finalités [RGPD art. 5.1.b, N1] ; une démo, une capture ou un dépôt public se diffusent sans contrôle ; et un jeu inventé de bout en bout n'a besoin d'aucune autorisation.

## 2. Pseudonymiser n'est pas anonymiser

| Notion | Ce que c'est | Statut juridique |
| --- | --- | --- |
| **Pseudonymisation** | Remplacer les noms par des codes, hacher les e-mails, décaler les dates ; une correspondance reste possible avec une information supplémentaire | Données **toujours personnelles**, RGPD applicable [RGPD art. 4.5 et considérant 26, N1] |
| **Anonymisation** | Plus aucune personne identifiable, par aucun moyen raisonnablement susceptible d'être utilisé | Hors du champ du RGPD [considérant 26, N1] |
| **Données synthétiques inventées** | Générées par des règles et des lois, sans partir de personnes réelles | Pas de données personnelles, si rien n'est recopié |
| **Données synthétiques apprises** | Générées par un modèle entraîné sur des données réelles | À traiter comme un risque de réidentification tant que l'inverse n'est pas démontré (§3) |

Le groupe de travail « Article 29 » (devenu le CEPD) évalue une anonymisation sur trois risques : **individualisation** (isoler une personne), **corrélation** (relier deux jeux sur la même personne) et **inférence** (déduire une information sur quelqu'un) [Avis 05/2014, N1/N3].

Pourquoi hacher ou retirer le nom ne suffit pas : la combinaison code postal, date de naissance et sexe suffisait à isoler environ 87 % de la population américaine [Sweeney 2000, N2] ; avec une quinzaine d'attributs démographiques, presque tout le monde est réidentifiable dans un jeu « anonymisé » [Rocher et al. 2019, N2].

## 3. Synthèse à partir de données réelles

Des outils (SDV, fiche `03`) apprennent la distribution d'une vraie base puis produisent des lignes nouvelles. C'est tentant, et risqué :

- un modèle peut **recopier** des lignes rares ou extrêmes (le seul client à 2 M€ de chiffre d'affaires reste reconnaissable) ;
- les attaques par inférence d'appartenance restent possibles ; un compromis réel existe entre utilité et confidentialité, et la synthèse ne garantit pas l'anonymat par défaut [Stadler et al. 2022, N2] ;
- la base d'entraînement, elle, reste une donnée personnelle : son usage doit avoir une base légale et une finalité.

À n'envisager que si : la finalité est légitime et documentée, la base réelle ne quitte pas son environnement autorisé, le jeu produit est testé (aucune ligne identique ou quasi identique à une ligne réelle, test de distance au plus proche voisin, valeurs rares écrêtées), et le responsable de traitement (ou le DPO) a validé. Sinon : inventer à partir de règles et de statistiques publiques agrégées (fichier des prénoms de l'INSEE, statistiques de consommation publiées). [N3]

## 4. Identifiants : valeurs de test publiées ou volontairement invalides

Un identifiant plausible peut exister : un IBAN au bon format avec une clé valide peut être celui de quelqu'un. Règle : **format de test publié** par un prestataire, ou **valeur volontairement invalide** que le code reconnaît comme fictive.

| Donnée | Faire | Ne pas faire |
| --- | --- | --- |
| E-mail | Domaines réservés `example.com`, `example.org`, `example.net`, ou les TLD `.test`, `.example`, `.invalid` [RFC 2606, RFC 6761, N4] | `prenom.nom@gmail.com` : l'adresse existe peut-être |
| Site web | `https://exemple.example` ou `example.org` | Un nom de domaine inventé qui pourrait être déposé |
| Adresse IP | Plages de documentation `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` [RFC 5737] ; IPv6 `2001:db8::/32` [RFC 3849] | Une IP publique au hasard |
| IBAN | IBAN de test d'un prestataire de paiement, en mode test uniquement (à recopier depuis sa documentation, à revérifier) ; sinon un IBAN **à clé invalide** : clé `00`, jamais attribuée (ISO 13616 : clés 02 à 98), **et** qui échoue au contrôle mod 97 — car 00 ≡ 97 (mod 97), un tirage au hasard sur 97 passerait ce contrôle ; le générateur doit retirer ces tirages (défaut réel trouvé par le test sur 200 graines de `assets/generer_foyers.py`) | Un IBAN au format et à la clé valides tiré au hasard |
| Carte bancaire | Numéros de test publiés par le prestataire (ex. Stripe `4242 4242 4242 4242`, à revérifier dans sa documentation) ; dans une maquette, afficher seulement `•••• 4242` | Un numéro qui passe la clé de Luhn tiré au hasard |
| NIR (numéro de sécurité sociale) | Ne pas en générer si l'écran n'en a pas besoin ; sinon une valeur à **clé de contrôle fausse** (clé ≠ 97 − (numéro mod 97)) et marquée fictive | Un NIR cohérent avec la date et le lieu de naissance d'un profil |
| Téléphone | Tranches réservées aux œuvres de fiction par l'ARCEP (liste à récupérer sur arcep.fr, à revérifier) ; sinon masquer (`06 •• •• •• 12`) | Un 06 au hasard : il sonnera chez quelqu'un |
| Adresse postale | Rues inventées dans des communes réelles (plausible et inoffensif), ou base d'adresses publique (BAN) sans nom de résident | L'adresse d'une personne connue de l'équipe |
| Nom, prénom | Combinaisons tirées de listes (Faker, prénoms INSEE) ; vérifier qu'aucune combinaison ne vise une personnalité ou un membre de l'équipe | Le nom d'un collègue, d'un client, d'une célébrité |
| Photo de profil | Initiales, avatar géométrique, illustration générique | Photo d'une vraie personne ; visage généré photo-réaliste sans le signaler |

Le code de validation de l'application **rejette** les valeurs invalides : pour une démo, prévoir un drapeau « jeu fictif » qui contourne ce contrôle, ou utiliser les valeurs de test du prestataire. Ne jamais désactiver la validation en production pour faire passer une démo.

## 5. L'étiquette « fictif »

- **Dans l'interface** : bandeau ou badge « Données fictives » visible sur chaque écran de démo, donc sur chaque capture.
- **Dans les exports** : colonne ou en-tête `source: synthetique`, nom de fichier qui le dit (`demo-fictif-graine42.csv`), métadonnées (graine, date de référence, version du générateur).
- **Dans les données** : un préfixe reconnaissable sur certains champs (`FICTIF-` dans les références, domaine `example.org`) permet de repérer une fuite vers la production.
- **Dans une présentation** : mention « données fictives » sur la diapo, statut **simulé** pour chaque chiffre (voir fiche `01` §6).

## 6. Profils sans stéréotypes

Les générateurs reproduisent les biais qu'on leur donne. Règles :

- **Décorréler** par défaut le genre, l'âge et l'origine supposée du nom, du métier, du revenu, de la catégorie de dépenses et du rôle dans l'application (pas « Kevin » en impayé et « Charles-Henri » en abonnement premium, pas toutes les administratrices nommées « Marie » secrétaires).
- **Diversifier les prénoms** avec plusieurs générations et origines, à partir de distributions publiques (fichier des prénoms de l'INSEE) plutôt que d'une courte liste écrite à la main.
- **Foyers variés** : personne seule, couple sans enfant, famille monoparentale, colocation, famille recomposée, couple de même sexe ; pas uniquement « couple + 2 enfants ».
- **Une corrélation réaliste n'est introduite que si le test en a besoin** (ex. revenus plus élevés en fin de carrière), et elle est écrite, sourcée et commentée dans le code.
- Relire un échantillon de 20 profils avec cette question : « un utilisateur se sentirait-il caricaturé ? ». [N5]

## 7. Sources

- Règlement (UE) 2016/679 (RGPD), art. 4.5, art. 5.1.b et considérant 26, EUR-Lex.
- Groupe de travail « Article 29 » (2014). Avis 05/2014 sur les techniques d'anonymisation (WP216).
- CNIL. « L'anonymisation de données personnelles », cnil.fr (page à revérifier avant citation).
- Rocher, L., Hendrickx, J. M. & de Montjoye, Y.-A. (2019). Estimating the success of re-identifications in incomplete datasets using generative models. *Nature Communications*, 10, 3069.
- Stadler, T., Oprisanu, B. & Troncoso, C. (2022). Synthetic Data — Anonymisation Groundhog Day. *USENIX Security Symposium*.
- Sweeney, L. (2000). *Simple Demographics Often Identify People Uniquely*. Carnegie Mellon University, Data Privacy Working Paper 3.
- IETF RFC 2606 (Reserved Top Level DNS Names), RFC 6761 (Special-Use Domain Names), RFC 5737 (IPv4 Address Blocks Reserved for Documentation), RFC 3849 (IPv6 Address Prefix Reserved for Documentation).
- ISO 13616 (IBAN), contrôle mod 97 ; documentation de test du prestataire de paiement utilisé (ex. Stripe, « Testing »), à revérifier.
- INSEE. Fichier des prénoms (données ouvertes, insee.fr).
