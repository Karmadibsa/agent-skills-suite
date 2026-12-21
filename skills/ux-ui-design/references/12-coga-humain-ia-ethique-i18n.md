# 12 — Compréhension, fonctions d'IA, choix loyaux et langues

Ouvrir seulement la partie utile. Confiance et preuves : fiche 23. Inclusion et usage long : fiche 24.

## 1. Aider à comprendre et à se souvenir

Appui : W3C, [Making Content Usable](https://www.w3.org/TR/coga-usable/), guide de conseils, **pas une norme** [N3]. Les critères WCAG cités sont [N1].

- Navigation et aide au même endroit d'une page à l'autre (3.2.3, 3.2.6).
- Rien ne change d'écran ou ne s'envoie par surprise, au simple focus ou à la saisie (3.2.1, 3.2.2).
- Ne pas faire recopier une information déjà donnée (3.3.7).
- Connexion sans épreuve de mémoire ni énigme obligatoire ; coller et gestionnaire de mots de passe acceptés (3.3.8).
- Limite de temps : la supprimer, la régler ou la prolonger, sauf nécessité réelle (2.2.1).
- Phrases courtes, un sujet à la fois, sigles expliqués, exemple concret.
- Travail long : dire où l'on en est, enregistrer, reprendre. Brouillon local seulement si les données le permettent.
- Une image ou un symbole complète un texte, il ne le remplace pas.

## 2. Fonctions d'IA

Appui : Amershi et al., *Guidelines for Human-AI Interaction*, CHI 2019 [N2].

| Moment | L'interface doit |
| --- | --- |
| Avant | Dire ce que la fonction sait faire, ses limites, et quelles données partent où |
| Pendant | Montrer l'état réel, permettre d'arrêter |
| Résultat | Distinguer ce qui est généré, montrer les sources, permettre de modifier |
| Erreur | Rejeter ou revenir facilement, continuer sans IA |
| Ensuite | Recueillir un avis sans interrompre |

- Nommer la fonction par ce qu'elle fait : « Résumer l'échange ». Pas d'étincelles ni de violet pour signaler « l'IA ».
- Un pourcentage de confiance donné par un modèle n'est pas une probabilité mesurée. Ne pas l'afficher sans validation.
- Une explication générée n'est pas la preuve du calcul.
- Une action irréversible, payante ou envoyée à quelqu'un demande une confirmation humaine.

**Règles pour les assistants**

- **[AIUI-01] Aperçu avant d'appliquer** [N3] : montrer l'avant et l'après, accepter partie par partie.
- **[AIUI-02] Arrêter et annuler** [N3] : bouton « Arrêter » accessible au clavier pendant la réponse, puis annulation de ce qui a été appliqué.
- **[AIUI-03] Sources réelles** [N3] : chaque fait important mène à sa source. Aucun faux message d'étape.
- **[AIUI-04] Suivre un agent** [N3] : une ligne par outil avec état et durée réels, détail à la demande, demandes d'accord réunies au même endroit avec leur contexte. Coût et arbre complet seulement si cela aide.

## 3. Choix loyaux

Le droit exact dépend du service : `legal-compliance`. Repères : RGPD articles 5, 7 et 25 ; règlement européen sur les services numériques, article 25, pour les **plateformes en ligne** ; droit de la consommation [N1].

- Refuser aussi facilement qu'accepter.
- Rien de payant ou d'intrusif coché d'avance.
- Prix complet avant l'engagement.
- Partir aussi simplement qu'arriver.
- Pas de rareté, d'urgence, d'avis ou de compteur inventés.
- Pas de phrase qui fait honte à celui qui refuse.
- Demander une donnée quand elle sert, et dire pourquoi.
- Export et suppression trouvables. Dire le délai et ce qui doit être conservé.

Question simple : si la personne comprenait tout, ferait-elle le même choix ?

## 4. Plusieurs langues

Seulement pour les langues réellement prévues et relues.

- **[I18N-01] Place et langue** [N3] : `lang` et `dir` corrects, aucune largeur fixe sur un texte. Essayer un texte 40 % plus long et une langue sans espaces si elle est prévue.
- **[I18N-02] Sens de lecture** [N3] : propriétés logiques (`margin-inline-start`, `text-align: start`). En écriture de droite à gauche, inverser les flèches de navigation, pas une horloge, une coche ni un bouton de lecture. Isoler les numéros et adresses avec `<bdi>`.
- **[I18N-03] Phrases entières** [N4] : jamais de morceaux collés. Pluriels avec `Intl.PluralRules` ou des messages complets.
- **[I18N-04] Langue, devise et fuseau séparés** [N4] : changer la langue ne change pas la monnaie facturée. Formater avec `Intl`, garder un fuseau nommé, vérifier le changement d'heure.

```js
new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR' }).format(-1250.5);
new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/Paris' }).format(new Date());
```

Choix de langue visible, noms dans leur propre langue, pas de drapeau pour représenter une langue. Garder la page courante. Ne pas déduire des goûts d'une nationalité.

## 5. Réseau absent

- `navigator.onLine` ne prouve pas que le service répond : se fier au résultat des appels.
- Dire ce qui est lisible, de quand cela date et ce qui attend d'être envoyé.
- Renvoi : un identifiant unique évite le doublon. Conflit : montrer les deux versions, ne pas écraser en silence.
- Donnée sensible : ne pas la garder sur l'appareil sans raison et protection.

## 6. Contrôle

1. Une personne extérieure explique la page avec ses mots. Sinon « Non fait ».
2. IA : arrêter, rejeter, annuler, puis finir la tâche sans elle.
3. Refuser et se désinscrire : compter les étapes, comparer avec accepter et s'inscrire.
4. Texte allongé, autre sens de lecture si prévu, 0, 1, 2 et 5 éléments, montant négatif.
5. Couper puis rétablir le réseau : rien de perdu, rien en double.
