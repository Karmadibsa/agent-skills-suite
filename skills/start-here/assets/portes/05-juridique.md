# Checklist 05 — Juridique (sites français)

Périmètre : mentions légales, données personnelles (RGPD), cookies et traceurs, CGU/CGV, droit à l'image.
Rattachement : volet « Mentions légales et données » de la porte 5 (`Open Claude/05-portes-et-checklists.md`), vérificateur « Juridique et données » (`07-verificateurs.md`). Sources internes : skill `legal-compliance`, fiches 00 à 05.
Textes et pages officielles consultés : décembre 2026 (voir « Sources consultées »). **Ce document n'est pas un conseil juridique** : il liste des contrôles techniques et documentaires. Un point vert ne prouve pas la conformité juridique.

Légende : **[Auto]** script · **[Relecture]** Claude, avec preuve · **[Responsable]** décision ou œil du responsable · **(conseillé)** non bloquant, tout le reste bloque. Statut du vérificateur : vert / rouge / non vérifiable (= rouge). Dérogation : seulement par le responsable, écrite dans `PORTES.md`.

## A. Qualification (à faire avant tout le reste)

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| A1 | `site.config.json` contient éditeur (statut : particulier non pro / EI / société / association), hébergeur, contact, données collectées, outils tiers ; aucun champ vide ni « À COMPLÉTER », « Lorem », « XXX » | [Auto] | Oui | Sortie du script (champ, fichier) |
| A2 | Matrice des obligations `docs/legal/obligations.md` : pour chaque obligation, source (texte + article), applicable ou non, raison | [Relecture] | Oui | Fichier, lignes |
| A3 | Inventaire technique réel : formulaires, scripts et iframes tiers, polices, cartes, vidéos, paiement, e-mail, cookies et `localStorage` écrits. Fait **dans le code et sur le site construit**, pas de mémoire | [Relecture] + [Auto] | Oui | Liste des domaines externes (extraction du build, requêtes réseau), `fichier:ligne` |
| A4 | Cas qui sortent de la checklist signalés au responsable : données de santé/sensibles, mineurs, grande échelle, transferts hors UE, place de marché, vente internationale, abonnement avec reconduction, publicité ciblée, litige en cours | [Responsable] | Oui (le signalement) | Mention dans le rapport ; renvoi à un juriste (voir « Non vérifiable ») |
| A5 | Groupe informel non déclaré : le site ne parle pas d'« association », « adhérents », « cotisation » (fiche 00) | [Relecture] | Oui si concerné | Recherche texte dans le build |

## B. Mentions légales

Base : LCEN (loi 2004-575) ; Bercy/service-public.fr (liste des mentions). Attention : la loi SREN (2024-449) a renuméroté la LCEN ; **ne jamais citer « art. 6 III » sans contrôle sur Légifrance** (je n'ai pas pu ouvrir Légifrance, voir « Non vérifiable »).

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| B1 | Page `/mentions-legales` existe, répond 200, lisible sans JavaScript | [Auto] | Oui | Code HTTP ; contenu présent dans le HTML brut (`curl`) |
| B2 | Lien vers cette page dans le pied de page de **toutes** les pages (y compris 404) | [Auto] | Oui | Crawl du build : liste des pages sans le lien = vide |
| B3 | Société/association : dénomination, forme juridique, siège, téléphone, e-mail, capital (société), RCS/RNE/RNA si existant, TVA si existante | [Relecture] | Oui | Page + `site.config.json` |
| B4 | Entrepreneur individuel : nom, prénom + mention « EI » / « entrepreneur individuel », adresse, e-mail, téléphone, immatriculation et TVA si existantes | [Relecture] | Oui | Idem |
| B5 | Directeur/directrice de la publication nommé(e) (et responsable de rédaction si applicable) | [Relecture] | Oui | Page |
| B6 | Hébergeur : nom, adresse, téléphone, **identique à l'hébergeur réellement utilisé** (`netlify.toml`, `vercel.json`, config Cloudflare…), recopié depuis la page légale de l'hébergeur | [Relecture] | Oui | Fichier de déploiement `fichier:ligne` ≈ page |
| B7 | Particulier non professionnel : anonymat possible vis-à-vis du public, **à condition** d'indiquer l'hébergeur et de lui avoir remis ses coordonnées (règle de la fiche 01, numérotation non vérifiée) | [Responsable] | Oui si concerné | Décision écrite dans `PORTES.md` ; juriste en cas de doute |
| B8 | Activité réglementée : ordre, titre professionnel, État d'obtention, règles applicables ; autorité d'autorisation le cas échéant | [Relecture] | Oui si concerné | Page |
| B9 | Aucun `[À COMPLÉTER]` / donnée inventée dans le build | [Auto] | Oui | `grep -ri "à compléter\|lorem\|xxx"` sur `dist/` = 0 résultat |
| B10 | Licences annoncées (code, contenus, marques) = fichiers `LICENSE` du dépôt | [Relecture] | (conseillé) | Fichier ≈ page |
| B11 | Déclaration d'accessibilité si le service entre dans le champ (voir « Non vérifiable ») | [Relecture] | Oui si concerné | Page + décision d'applicabilité écrite |

## C. Données personnelles (RGPD)

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| C1 | Page `/confidentialite` présente, liée depuis le pied de page de toutes les pages | [Auto] | Oui | Crawl du build |
| C2 | Contenu : responsable du traitement (+ DPO s'il existe) ; par finalité : données, base légale, durée, destinataires ; transferts hors UE et garanties ; droits (accès, rectification, effacement, limitation, opposition, portabilité, retrait du consentement, directives post mortem) et comment les exercer ; droit de réclamation CNIL ; caractère obligatoire/facultatif des données | [Relecture] | Oui | Page, section par section |
| C3 | **Cohérence document ↔ code** : chaque traitement de l'inventaire (A3) figure dans la politique ; aucun traitement dans la politique absent du code | [Relecture] | Oui | Tableau inventaire/document |
| C4 | Chaque formulaire : mention courte (finalité, base légale, durée, lien confidentialité) ; champs strictement nécessaires ; facultatifs signalés | [Relecture] + [Auto] (présence du lien) | Oui | Capture + `fichier:ligne` du gabarit |
| C5 | Case de consentement newsletter/marketing : distincte, **décochée**, ne conditionne pas le service ; aucune autre case pré-cochée | [Auto] | Oui | Recherche `checked` sur les `input` du build ; test E2E |
| C6 | Contact fonctionnel pour exercer ses droits (adresse testée) | [Responsable] | Oui | Test d'envoi + réponse reçue |
| C7 | Registre des traitements `docs/legal/registre-traitements.md` : une ligne par traitement (finalité, catégories, destinataires, transferts, durée, sécurité) | [Relecture] | Oui si des données personnelles sont traitées | Fichier |
| C8 | Sous-traitants (hébergeur, e-mail, support, paiement) : contrat/DPA accepté, listé | [Responsable] | Oui si concerné | Capture de l'acceptation ou référence du contrat |
| C9 | Durées de conservation annoncées appliquées dans le code (purge, rotation des journaux) | [Relecture] | Oui | `fichier:ligne` de la tâche de purge |
| C10 | Procédure en cas de violation de données écrite (notification CNIL sous 72 h si risque ; information des personnes si risque élevé) | [Relecture] | (conseillé) | Fichier `docs/legal/` |

## D. Cookies et traceurs

Base : article 82 de la loi Informatique et Libertés ; lignes directrices et recommandation CNIL (version consolidée janvier 2026) ; page CNIL « mesure d'audience ». Le consentement doit être libre, spécifique, éclairé, univoque, retirable aussi simplement qu'il a été donné.

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| D1 | **Aucun cookie ni traceur non exempté déposé avant consentement** : navigation privée, 1ʳᵉ visite, sans interaction, sur chaque page type | [Auto] | Oui | Journal des requêtes réseau (HAR) de la 1ʳᵉ charge : zéro requête vers un domaine tiers de traçage/publicité/analytics non exempté ; liste des cookies et entrées `localStorage`/`sessionStorage` = uniquement les strictement nécessaires |
| D2 | Même contrôle **après « Tout refuser »** : toujours aucun traceur ; le refus ne bloque pas l'accès au site | [Auto] | Oui | HAR + stockage après refus |
| D3 | Même contrôle **après acceptation** : seuls les traceurs listés dans la page cookies apparaissent (pas d'extra) | [Auto] | Oui | HAR + stockage comparés à la liste |
| D4 | Contenus externes intégrés (YouTube, cartes, réseaux sociaux, widgets) : chargés seulement après accord, ou remplacés par un espace réservé cliquable ; **aucune requête vers le tiers avant le clic**. La CNIL (FAQ Q23) exige le consentement avant d'activer une vidéo tierce qui dépose des traceurs | [Auto] | Oui si présents | HAR avant/après activation |
| D5 | Polices, CDN, scripts tiers : inventoriés ; auto-hébergement préféré. Statut « consentement requis ou non » pour chacun décidé et écrit (la FAQ CNIL consultée ne traite pas les polices) | [Relecture] | Oui | Tableau domaine → traceur ou non → décision |
| D6 | Mesure d'audience : soit **sans cookie/exemptée** (finalité limitée à la mesure d'audience pour l'éditeur seul, statistiques anonymes, pas de recoupement, pas d'identifiant commun à plusieurs sites, configuration conforme au guide de l'outil), soit soumise au consentement comme D1–D3 | [Relecture] | Oui si un outil existe | Configuration de l'outil, `fichier:ligne`, HAR |
| D7 | Si aucun traceur non exempté n'existe : **pas de bandeau** (n'en ajouter « par principe » qu'avec décision du responsable) | [Auto] + [Relecture] | Oui | Conclusion de D1 + inventaire ; la page confidentialité mentionne les traceurs exemptés |
| D8 | Bandeau (si traceurs) : « Tout accepter » et « Tout refuser » **sur le même écran, même format**, même poids visuel (CNIL, recommandation § 2.3) | [Relecture] | Oui | Capture ordinateur + téléphone |
| D9 | Fermeture/non-réponse : si la fermeture de la fenêtre vaut refus, c'est dit clairement sur le bandeau ; elle ne vaut jamais acceptation | [Relecture] | Oui | Capture + test de la croix |
| D10 | Second niveau : une case par finalité, **décochée** par défaut ; finalités décrites clairement ; liste des responsables de traitement accessible au moment du choix | [Relecture] | Oui | Capture, DOM |
| D11 | Lien permanent « Gérer les cookies » (pied de page) qui rouvre le choix ; retirer le consentement aussi simple que le donner ; après retrait, les requêtes tierces cessent | [Auto] | Oui | Test E2E : clic → bandeau ; HAR après retrait |
| D12 | Preuve du consentement conservable (date, version du bandeau/choix) ; choix mémorisé (6 mois recommandé par la CNIL, « bonne pratique ») | [Relecture] | Oui pour la preuve ; (conseillé) pour les 6 mois | Code `fichier:ligne` |
| D13 | Traceurs d'audience exemptés : durée de vie ≤ 13 mois sans prolongation automatique, données ≤ 25 mois (recommandations CNIL, non obligatoires) | [Relecture] | (conseillé) | Configuration de l'outil |
| D14 | Bandeau accessible : clavier, focus géré, contraste, utilisable à 200 % et à 320 px, ne masque pas le contenu sans possibilité de répondre | [Relecture] | Oui | Parcours clavier + captures |
| D15 | Page `/cookies` (ou section) : liste réelle des traceurs, finalités, durées, responsables ; cohérente avec D1–D3 | [Relecture] | Oui si traceurs | Page ≈ HAR |

## E. CGU

Non obligatoires en soi ; fortement recommandées dès qu'il y a des comptes ou des contenus d'utilisateurs (pratique contractuelle, pas un texte).

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| E1 | Comptes ou contenus d'utilisateurs → page `/cgu` présente et liée ; sinon marquée « non applicable » dans `obligations.md` avec la raison | [Relecture] | (conseillé) | Fichier |
| E2 | Acceptation démontrable (case non pré-cochée ou acte clair à l'inscription), version acceptée conservée | [Relecture] | (conseillé) | Code `fichier:ligne` |
| E3 | Contenus publiés par des utilisateurs : mécanisme de signalement et contact ; applicabilité du règlement DSA examinée | [Responsable] | Oui si contenus d'utilisateurs | Décision écrite ; juriste (voir « Non vérifiable ») |
| E4 | Texte décrivant ce que fait réellement le service (pas de clause copiée sans lien avec le produit) | [Relecture] | Oui si CGU présentes | Relecture clause par clause |

## F. CGV (vente en ligne) — **la relecture par un professionnel du droit est exigée par la porte 5**

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| F0 | Un juriste/avocat a relu les CGV, le tunnel de commande et la médiation | [Responsable] | Oui | Date, nom, retour écrit dans `PORTES.md` |
| F1 | Page `/cgv` présente, liée (pied de page + tunnel) ; CGV consommateurs sur le site | [Auto] | Oui si vente | Crawl |
| F2 | Information précontractuelle avant commande : caractéristiques essentielles, prix **TTC**, frais, délais de livraison, identité/coordonnées du vendeur, paiement, conditions du droit de rétractation et formulaire type | [Relecture] | Oui | Captures du tunnel, `fichier:ligne` |
| F3 | Livraison/exécution : date ou délai indiqué (à défaut, 30 jours maximum selon la DGCCRF) | [Relecture] | Oui | CGV, tunnel |
| F4 | Rétractation 14 jours : délai, exercice sans motif, formulaire type accessible, remboursement sous 14 jours, exceptions (biens personnalisés, contenus numériques commencés avec accord exprès, etc.) annoncées | [Relecture] | Oui | CGV + formulaire |
| F5 | Prestation commençant avant la fin du délai : accord exprès du consommateur recueilli dans le tunnel | [Relecture] | Oui si concerné | Capture, code |
| F6 | Garanties légales (conformité, vices cachés) mentionnées ; aucune clause ne les écarte | [Relecture] | Oui | CGV |
| F7 | **Médiateur de la consommation désigné** (obligation pour tout professionnel vendant à des consommateurs, sans seuil de taille) : nom, adresse postale et site web visibles sur le site **et** dans les CGV/bons de commande ; le médiateur existe réellement | [Relecture] + [Responsable] (désignation) | Oui si B2C | CGV, page, courrier d'adhésion/contrat de médiation |
| F8 | Récapitulatif avant validation (articles, prix TTC, frais) ; bouton final « Commande avec obligation de paiement » ou formule équivalente non ambiguë | [Auto] + [Relecture] | Oui | Test E2E : libellé du bouton ; capture |
| F9 | Case d'acceptation des CGV décochée ; **aucune option payante pré-cochée** | [Auto] | Oui | Test E2E ; recherche `checked` |
| F10 | Confirmation de commande sur support durable (e-mail) avec informations précontractuelles/CGV et formulaire de rétractation | [Relecture] | Oui | E-mail réel reçu en test |
| F11 | Abonnement : fonctionnalité de résiliation en ligne gratuite (en vigueur depuis le 1ᵉʳ juin 2023, art. L215-1-1 et D215-1 à D215-3 cités par service-public.fr) | [Relecture] | Oui si abonnement | Parcours testé |
| F12 | Version des CGV acceptée conservée avec chaque commande | [Relecture] | Oui | Schéma de données, `fichier:ligne` |
| F13 | B2B : CGV communiquées sur demande ; délais de paiement, pénalités de retard et indemnité forfaitaire de recouvrement (40 €) mentionnés (fiche 03 ; non revérifié, voir « Non vérifiable ») | [Relecture] + [Responsable] | Oui si B2B | CGV |
| F14 | Aucun lien mort vers l'ancienne plateforme européenne de règlement en ligne des litiges (affirmation de la fiche 03, non vérifiée par moi) | [Auto] | (conseillé) | Recherche de l'URL dans le build |

## G. Droit à l'image

Base : droit au respect de la vie privée et de l'image (Code civil art. 9, jurisprudence) ; CNIL « Demander le retrait de votre image en ligne ».

| # | Point | Type | Bloquant | Preuve attendue |
| --- | --- | --- | --- | --- |
| G1 | Inventaire des photos/vidéos où une personne est reconnaissable, avec pour chacune : modèle d'autorisation retenu | [Relecture] | Oui | Tableau image → autorisation (fichier, date) |
| G2 | Modèle **autorisation écrite** (recommandé) : datée, signée ou case en ligne, conservée, précisant support, finalité, durée (CNIL) | [Relecture] | Oui si ce modèle | Autorisations présentes |
| G3 | Mineurs : autorisation écrite des titulaires de l'autorité parentale (CNIL) ; à défaut, aucun mineur reconnaissable publié | [Relecture] + [Responsable] | Oui | Autorisations ; contrôle visuel des images |
| G4 | Modèle « faible friction » (accord non écrit) : choisi **par le responsable en connaissance du risque**, écrit dans `docs/legal/obligations.md` avec ses limites ; jamais pour les mineurs, l'usage commercial ou publicitaire sans avis d'un juriste | [Responsable] | Oui si ce modèle | Décision écrite |
| G5 | Procédure de retrait : contact indiqué dans la politique de confidentialité ; retrait possible sans justification ; délai annoncé réellement tenu (les « 72 h » de la fiche 05 sont un choix interne, non une règle légale) | [Relecture] | Oui | Page + test d'une demande |
| G6 | Aucune personne ayant refusé, aucune photo humiliante ou prise en lieu privé | [Relecture] | Oui | Contrôle visuel de chaque image |
| G7 | Politique de confidentialité : finalité, durée, retrait pour les photos | [Relecture] | Oui | Page |
| G8 | Métadonnées EXIF (GPS, appareil) retirées des images publiées | [Auto] | (conseillé) | `exiftool` sur `dist/` = pas de GPS |

## Hors liste (à chercher activement par le vérificateur)

Formulaires cachés ou tiers (Netlify Forms, Formspree) ; pixels de suivi dans les e-mails transactionnels ; liens de partage social qui déposent des traceurs ; journaux serveur avec adresses IP et leur durée ; cookies posés par l'hébergeur ou le CDN ; données du site dans les en-têtes/`sitemap`/commentaires HTML ; mentions légales obsolètes après changement d'hébergeur.

## Non vérifiable (ce que je n'ai pas pu confirmer, et qui doit le faire)

**Relève d'un juriste (je ne donne pas de conseil juridique)** :
- La validité juridique des CGV/CGU, des clauses (clauses abusives), de la base légale retenue pour chaque finalité et de la mise en balance « intérêt légitime ».
- Le statut d'éditeur (particulier non pro vs professionnel) et l'anonymat éventuel : un statut mal qualifié change les mentions obligatoires.
- Données sensibles, mineurs, grande échelle, transferts hors UE, DSA/hébergeur de contenus, place de marché, abonnements, vente internationale, publicité ciblée, litige ou contrôle en cours.
- Le modèle « faible friction » du droit à l'image et tout usage commercial de portraits.
- Le champ d'application de l'obligation d'accessibilité (loi 2005-102 art. 47 / directive 2019/882) : service-public.fr mentionne l'accessibilité pour les PME depuis le 28 juin 2025, mais je n'ai pas vérifié le champ exact ni l'exemption des microentreprises.
- Le choix et la désignation du médiateur (seul le principe de l'obligation est vérifié).

**Non consulté ou non confirmé par moi** :
- Textes en vigueur sur Légifrance et EUR-Lex : les deux pages Légifrance tentées ont échoué (erreur côté site) ; le RGPD (EUR-Lex) n'a pas été rouvert. La numérotation actuelle des paragraphes éditeur/hébergeur de la LCEN après SREN n'est donc **pas confirmée** : service-public.fr cite les articles 1-1, 6 et 19 de la LCEN ; une page secondaire indique que d'anciens « art. 6 III » ont été restructurés.
- Montants B2B (40 € d'indemnité, L441-10, D441-5), L221-14 et L221-28 pris tels quels dans la fiche 03 : L221-14 (bouton) et L221-13 (confirmation), L221-18 et suivants, L221-5, L215-1-1 sont recoupés par les pages DGCCRF/service-public ; les autres non.
- Fermeture de la plateforme européenne de règlement en ligne des litiges (règl. 2024/3228) : non recoupée.
- Droit d'opposition pour la mesure d'audience exemptée : non mentionné sur la page CNIL consultée.
- Lecteur d'écran réel sur le bandeau (NVDA) : à tester par le responsable ou un testeur.
- Vérifier la version en vigueur de chaque texte avant publication ; les pages consultées peuvent évoluer.

## Sources consultées (décembre 2026)

- CNIL, recommandation « cookies et autres traceurs », version consolidée (janvier 2026) : https://cnil.fr/sites/default/files/2026-01/recommandation_cookies_consolidee.pdf
- CNIL, FAQ cookies et traceurs : https://cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ
- CNIL, « Cookies et traceurs : que dit la loi ? » (art. 82) : https://cnil.fr/fr/cookies-traceurs-que-dit-la-loi
- CNIL, mesure d'audience exemptée : https://www.cnil.fr/fr/cookies-solutions-pour-la-mesure-daudience
- CNIL, retrait de l'image en ligne / photos : https://www.cnil.fr/fr/les-conseils-de-la-cnil-pour-mieux-maitriser-la-publication-de-photos-0
- Service-public.fr Entreprendre, mentions obligatoires d'un site : https://entreprendre.service-public.gouv.fr/vosdroits/F37351?lang=fr
- Service-public.fr Entreprendre, médiation de la consommation : https://entreprendre.service-public.gouv.fr/vosdroits/F33338?lang=fr
- Service-public.fr, droit de rétractation (achat à distance) : https://www.service-public.gouv.fr/particuliers/vosdroits/F10485?lang=fr
- DGCCRF, e-commerce, règles applicables : https://www.economie.gouv.fr/dgccrf/Publications/Vie-pratique/Fiches-pratiques/E-commerce-regles-applicables-au-commerce-electronique
- DGCCRF, vente à distance (enquête) : https://www.economie.gouv.fr/dgccrf/vente-a-distance
- Loi SREN (numérotation LCEN, source secondaire, contenu partiel) : https://www.doctrine.fr/l/texts/lois/JORFTEXT000049563368/articles/LEGIARTI000049565876
- Tentés sans succès : https://www.legifrance.gouv.fr/jorf/article_jo/JORFARTI000049563632 et https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000049563368

## Ce que j'ai changé et pourquoi

Par rapport à la checklist juridique de la porte 5 et à la fiche 04 du skill :
1. **Points numérotés avec type, caractère bloquant et preuve** (la porte 5 n'avait que 6 lignes juridiques) ; découpage en 7 blocs, dont CGU, CGV et droit à l'image qui n'y figuraient pas.
2. **Preuve réseau explicite** (D1–D3, D11) : avant consentement, après refus, après acceptation, après retrait ; la porte 5 ne testait que « avant consentement ».
3. **Cookies, deux corrections de la fiche 02/04** : (a) « aucune fermeture par la croix valant acceptation » devient « si la fermeture vaut refus, c'est dit clairement » (formulation de la CNIL, § 2.3) ; (b) les 6 mois de mémorisation et les 13/25 mois de la mesure d'audience sont classés « recommandation / bonne pratique », donc (conseillé), car la CNIL les présente ainsi.
4. **Contenus externes (D4)** ajoutés, appuyés sur la FAQ CNIL Q23 ; les polices sont signalées comme non tranchées par la source consultée (D5).
5. **Médiation (F7)** : bloquante pour toute vente B2C, sans seuil de taille, avec affichage sur le site et dans les CGV (service-public.fr), ce que la porte 5 ne disait pas.
6. **Résiliation en ligne (F11)** ajoutée (L215-1-1, confirmé par service-public.fr et DGCCRF) ; accord exprès avant exécution anticipée (F5) et livraison à 30 jours par défaut (F3) ajoutés d'après la DGCCRF.
7. **Droit à l'image** : les « 72 h » sont désignées comme choix interne et non comme règle ; la fiche 05 cite l'article 9 du Code civil sans que la CNIL consultée détaille un « droit à l'image » : je renvoie à « Code civil art. 9 et jurisprudence ».
8. **Mentions légales** : je n'ai pas repris « LCEN art. 6 III » comme certain, car la numérotation a changé avec la loi SREN et je n'ai pas pu ouvrir Légifrance ; renvoi à contrôle.
9. **Section « Non vérifiable »** : sépare ce qui relève d'un juriste de ce que je n'ai simplement pas pu confirmer, et liste chaque URL consultée ou tentée.
10. Point [Responsable] F0 conservé : relecture par un professionnel du droit exigée pour toute vente en ligne (porte 5), le contrôle automatique ne remplace pas un avocat.
