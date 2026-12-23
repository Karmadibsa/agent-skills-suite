# 04 — Gabarit Word et vérification automatique du livrable

Statut : référentiel Écrit académique · Skill : academic-writing. Sources au §8.

Le gabarit imposé par l'établissement (page de garde, marges, polices) l'emporte sur tout ce qui suit. Les consignes ci-dessous valent pour Microsoft Word ; LibreOffice Writer et Google Docs offrent les mêmes fonctions sous d'autres noms (styles, table des matières, légendes, renvois). Un écrit en LaTeX ou en Markdown converti (Pandoc, Quarto) obtient les mêmes résultats par construction ; le contrôle du §6 porte alors sur le PDF et la bibliographie.

## 1. Les styles d'abord

Tout se règle par des **styles**, jamais par une mise en forme à la main (gras + taille 14 pour faire un titre) :

| Élément | Style Word | Réglages habituels (à remplacer par ceux du guide) |
| --- | --- | --- |
| Corps du texte | Normal | Police lisible (Arial, Calibri, Times New Roman 12 pt), interligne 1,5, justifié ou aligné à gauche, espacement après paragraphe plutôt que lignes vides |
| Titres de parties | Titre 1, Titre 2, Titre 3 | Numérotation automatique liée aux styles (« Liste à plusieurs niveaux ») ; Titre 1 commence une nouvelle page si le guide le demande |
| Légendes | Légende | Au-dessus des tableaux, au-dessous des figures en usage français courant ; en APA 7 : numéro en gras et titre en italique **au-dessus** du tableau comme de la figure |
| Citation longue | Citation | Retrait gauche, sans guillemets (fiche `03` §1) |
| Bibliographie | Bibliographie | Retrait suspendu de 1,27 cm |
| Annexes | Titre annexe (style personnalisé fondé sur Titre 1) | Numérotation A, B, C… |

Pourquoi : les styles alimentent le sommaire, le volet de navigation, les signets du PDF et la structure lue par les lecteurs d'écran ; un titre « fait à la main » n'apparaît nulle part [N4]. Le script du §6 refuse un document sans style de titre.

Ne jamais sauter un niveau (Titre 1 puis Titre 3) : la structure devient incohérente pour le sommaire et pour l'accessibilité [WCAG 2.2, critère 1.3.1, N1 pour les publications soumises à l'obligation d'accessibilité, N3 sinon].

## 2. Sommaire, listes et renvois automatiques

- **Table des matières** : Références > Table des matières, niveaux 1 à 3. Elle se met à jour (clic droit > Mettre à jour les champs > Mettre à jour toute la table) **avant chaque export PDF**.
- **Légendes** : Références > Insérer une légende, étiquettes « Figure » et « Tableau ». Elles sont numérotées par un champ `SEQ` et se renumérotent seules.
- **Table des figures et des tableaux** (si le guide la demande) : Références > Insérer une table des illustrations.
- **Renvois** : Références > Renvoi (« voir la figure 3 », « voir l'annexe B ») plutôt qu'un numéro tapé à la main. Un renvoi cassé affiche « Erreur ! Source du renvoi introuvable » : le script du §6 le détecte.
- **Notes de bas de page** : Références > Insérer une note ; en APA 7, elles restent rares (les citations sont dans le texte).
- **Avant l'export** : tout sélectionner (Ctrl+A) puis F9 pour mettre à jour tous les champs.

## 3. Pagination et sections

- Une **section** par zone de numérotation différente : page de garde (pas de numéro), pages liminaires (sommaire, remerciements, résumé : chiffres romains si le guide le demande), corps (1, 2, 3…), annexes (numérotation séparée si la consigne le dit, par exemple « Annexes · page 1 »).
- Mise en page > Sauts > Section (page suivante), puis dans l'en-tête ou le pied : désactiver « Lier au précédent » et choisir le format de numéro.
- Vérifier sur le PDF que la numérotation repart bien là où la consigne le veut : c'est ce que le correcteur voit.
- Le **volume** compte souvent « hors page de garde, sommaire, bibliographie et annexes » : le mesurer sur le PDF, section par section, et l'écrire dans le compte rendu.

## 4. Figures, tableaux et annexes

- Chaque figure et chaque tableau : un numéro, un titre qui dit ce qu'il montre, la **source** sous la figure (« Source : INSEE (2024), table X » ou « Source : élaboration propre à partir de… »), et le **statut des chiffres** (observé, simulé, supposé : fiche `06` §5).
- Chaque figure est **appelée dans le texte** avant d'apparaître (« La figure 2 montre… »).
- Texte alternatif sur chaque image (clic droit > Modifier le texte de remplacement) ; une figure purement décorative est marquée comme telle.
- Les graphiques suivent les règles de `ux-dataviz-admin` (choix du graphique, axes honnêtes).
- **Annexes** : ce qui prouve sans alourdir (questionnaire, guide d'entretien, matrice de littérature, calculs, déclaration d'usage de l'IA, journal des contributions). Chacune est appelée au moins une fois dans le corps. Une annexe ne remplace pas une démonstration attendue dans le corps.

## 5. Export PDF

- Fichier > Enregistrer sous > PDF, avec « Créer des signets à l'aide des titres » et « Balises de structure du document pour l'accessibilité » cochés. Choisir PDF/A (ISO 19005) quand l'établissement archive les mémoires [N1 si exigé, N4 sinon].
- Polices incorporées (par défaut dans Word) : le PDF s'affiche de la même façon partout.
- **Inspecter le document** avant l'envoi (Fichier > Informations > Inspecter le document) : commentaires, marques de révision, propriétés (auteur, entreprise), texte masqué. En dépôt anonyme, l'auteur des propriétés doit être vide.
- Ouvrir le PDF et le **feuilleter en entier** : saut de page parasite, tableau coupé, figure décalée, page blanche, renvoi en erreur. Aucun script ne remplace ce coup d'œil.
- Nommer le fichier comme demandé (sinon `AAAA-MM-JJ_Nom_Livrable_vX.pdf`) et garder la version déposée telle quelle (fiche `05` §2).

## 6. Vérification automatique : `assets/verifier_livrable.py`

Le script lit le `.docx` (sans le modifier) et rend un tableau de contrôles. Bibliothèque standard Python 3.10+ ; `pypdf` est utilisé s'il est installé, pour compter les pages du PDF.

Les commandes se lancent depuis le dossier du skill `academic-writing` (sinon, adapter le chemin du script).

```bash
# contrôle de base
python assets/verifier_livrable.py livrable.docx

# avec les consignes du sujet et le PDF exporté
python assets/verifier_livrable.py livrable.docx --config consignes.json --pdf livrable.pdf

# résoudre les DOI (doi.org) et ouvrir les liens externes : nécessite le réseau
python assets/verifier_livrable.py livrable.docx --en-ligne

# découper le corps (hors bibliographie) en blocs pour un détecteur de similarité gratuit
python assets/verifier_livrable.py livrable.docx --blocs blocs/ --taille-bloc 9500
```

Fichier `consignes.json` (toutes les clés sont facultatives ; le remplir à partir de la matrice d'exigences de la fiche `01`) :

```json
{
  "titres_obligatoires": ["Introduction", "Revue de littérature", "Méthode", "Conclusion", "Références"],
  "chaines_interdites": ["nom de l'entreprise à anonymiser"],
  "chaines_obligatoires": ["Déclaration d'usage de l'IA"],
  "pages_min": 15,
  "pages_max": 20,
  "references_min": 15,
  "titres_bibliographie": ["Références", "Bibliographie"],
  "anonyme": true
}
```

| ID | Contrôle | Ce que le script ne sait pas faire |
| --- | --- | --- |
| S1–S3 | Titres en styles, pas de saut de niveau, titres obligatoires présents | Juger si le plan répond à la question |
| S4–S5 | Champ de sommaire (TOC), numéros de page (champ PAGE) | Savoir si le sommaire a été mis à jour : ouvrir le PDF |
| S6–S7 | Légendes numérotées (champ SEQ) comparées au nombre d'images et de tableaux | Distinguer un logo d'une figure : statut « À VÉRIFIER » |
| P1–P3 | Résidus (« Erreur ! Signet non défini », TODO, [À COMPLÉTER]…), chaînes interdites et obligatoires | — |
| P4–P6 | Commentaires, marques de révision, auteur dans les métadonnées | — |
| V1–V2 | Pages (PDF si fourni, sinon valeur enregistrée par Word, approximative), mots | Savoir ce que la consigne compte dans le volume |
| B1–B4 | Nombre d'entrées, correspondance citations ↔ bibliographie (repérage heuristique auteur-date APA) | Une citation au format inhabituel peut échapper au repérage : relire les lignes « À VÉRIFIER » |
| L1–L2 | DOI existants (API handles de doi.org), liens ouverts, avec `--en-ligne` | Vérifier que le DOI correspond bien à la **bonne** référence : comparer le titre (fiche `02` §4) |
| I1 | Blocs de texte pour un détecteur de similarité | Le détecteur lui-même (fiche `06` §2) |

Statuts rendus : `OK`, `ÉCART` (code de sortie 1), `À VÉRIFIER` (contrôle humain), `NON FAIT` (option ou réseau absent). Dans le compte rendu du skill, la ligne « vérification du livrable » vaut **Exécuté** avec la sortie du script jointe ; les contrôles `NON FAIT` du script restent « Non fait » avec leur raison.

Le script est un point de départ : l'adapter au sujet (mentions obligatoires, marges imposées, nombre de figures) plutôt que de cocher à la main. Un projet qui génère son `.docx` par programme peut aussi l'appeler en intégration continue.

## 7. Critères de recette avant dépôt

| Critère | Méthode |
| --- | --- |
| Le script ne rend aucun `ÉCART` | Sortie jointe au compte rendu |
| Chaque `À VÉRIFIER` du script a été regardé | Ligne par ligne dans le compte rendu |
| Le PDF a été ouvert et feuilleté en entier | Statut « Exécuté » par l'étudiant ; l'IA ne peut pas l'affirmer sans avoir lu le PDF |
| Le volume respecte la consigne, avec ce qu'elle compte | Pages du PDF par section |
| Le nom du fichier et le format suivent la consigne | Comparaison avec la matrice (fiche `01` §2) |

## 8. Sources

- W3C. (2023). *Web Content Accessibility Guidelines (WCAG) 2.2*. https://www.w3.org/TR/WCAG22/ (critère 1.3.1, appliqué aux documents). [N1/N3]
- International Organization for Standardization. (2005). *Document management — Electronic document file format for long-term preservation — Part 1: Use of PDF 1.4 (PDF/A-1)* (ISO 19005-1:2005), et parties suivantes de la série ISO 19005. [N1 si exigée, N4 sinon]
- Microsoft. (s. d.). *Rendre vos documents Word accessibles aux personnes handicapées*. Support Microsoft. https://support.microsoft.com [N3]
- American Psychological Association. (2020). *Publication manual of the American Psychological Association* (7ᵉ éd.), chap. 7 (tableaux et figures). https://doi.org/10.1037/0000165-000 [N4]
