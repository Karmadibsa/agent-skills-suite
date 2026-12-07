#!/usr/bin/env node
/**
 * tirage_direction.mjs — Tire une direction artistique de départ avec une graine,
 * en excluant les ornières connues d'une catégorie (ux-art-direction, fiche 07).
 *
 * Aucune dépendance. Idée inspirée d'Impeccable (Apache 2.0), listes et règles maison.
 * Usage : node tirage_direction.mjs [--seed 42] [--categorie finance] [--json]
 */

const args = process.argv.slice(2);
const getArg = (flag) => {
  const i = args.indexOf(flag);
  return i >= 0 && i + 1 < args.length ? args[i + 1] : null;
};

const seedInput = getArg('--seed');
const seed = seedInput !== null ? Number(seedInput) || hashStr(seedInput) : Math.floor(Math.random() * 100000);
const categorie = (getArg('--categorie') || 'general').toLowerCase();
const jsonOut = args.includes('--json');

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const PALETTES = [
  { id: 'papier-rouille', nom: 'Papier chaud + terre cuite', famille: 'neutre-chaud', note: 'Fond crème cassé, encre charbon, accent terre cuite ; éviter sur lecture longue si non demandé.' },
  { id: 'ardoise-cobalt', nom: 'Ardoise pâle + bleu signal', famille: 'technique-froid', note: 'Gris bleutés très propres, filet 1 px, un seul bleu franc pour l’action.' },
  { id: 'craie-foret', nom: 'Craie minérale + vert forêt profond', famille: 'nature-sobre', note: 'Blanc minéral froid, vert dense et sombre plutôt que vert écolo cliché.' },
  { id: 'encre-ambre', nom: 'Encre nocturne + ambre chaud', famille: 'sombre-editorial', note: 'Sombre chaleureux (pas noir pur), texte ivoire, accent ambre mesuré.' },
  { id: 'lin-prussian', nom: 'Lin blanchi + bleu de Prusse', famille: 'editorial-classique', note: 'Grande tenue documentaire, fort contraste, zéro effet brillant.' },
  { id: 'beton-vermillon', nom: 'Béton clair + vermillon ponctuel', famille: 'brutaliste-clair', note: 'Grille visible, angles secs, rouge-orange réservé à l’état critique ou CTA unique.' },
  { id: 'sauge-anthracite', nom: 'Sauge désaturée + anthracite', famille: 'calme-organique', note: 'Apaisant sans tomber dans le pastel médical.' },
];

const TYPOS = [
  { id: 'editorial-serif', nom: 'Titre à empattements expressifs (Fraunces / Newsreader) + Sans lisible (Atkinson / Source Sans)' },
  { id: 'humaniste-sobre', nom: 'Sans humaniste géométrique (Plus Jakarta / Instrument) + corps neutre lisible' },
  { id: 'grotesque-serre', nom: 'Grotesque dense et serré en titre (Space Grotesk / Archivo) + corps classique' },
  { id: 'technique-exact', nom: 'Système assumé ou IBM Plex Sans + chiffres tabulaires réservés aux tableaux' },
  { id: 'journal-contraste', nom: 'Serif de presse (Lora / Literata) + sans condensé pour métadonnées' },
];

const COMPOSITIONS = [
  { id: 'asymetrique-7-5', nom: 'Ouverture asymétrique 7/5 avec objet interactif ou donnée réelle en haut de page' },
  { id: 'sommaire-marge', nom: 'Rail fixe à gauche + large espace de travail ou de lecture à droite + notes en marge' },
  { id: 'bandeau-sequence', nom: 'Grand titre pleine largeur ancré en haut, suivi d’une bande de preuve sans cartes répétées' },
  { id: 'liste-detail', nom: 'Maître-détail en deux ou trois colonnes côte à côte exploitant ≥ 90 % de la largeur' },
  { id: 'index-filets', nom: 'Structure par filets horizontaux 1 px et grands écarts d’échelle typographique (zéro carte)' },
];

const ACCENTS = [
  { id: 'filet-reperage', nom: 'Filets d’alignement et marqueurs numérotés issus du métier' },
  { id: 'aplat-plein', nom: 'Un grand bloc de couleur pleine qui isole la donnée ou la promesse n° 1' },
  { id: 'simulateur-direct', nom: 'Un mini-simulateur manipulable directement dans l’écran d’ouverture' },
  { id: 'typographie-echelle', nom: 'Un très fort contraste d’échelle entre le chiffre/titre clé et le reste de la page' },
];

const ORNIERES = {
  finance: { palettes: ['craie-foret'], note: 'Évite le vert « argent » générique et les cartes de métriques arrondies.' },
  sante: { palettes: ['sauge-anthracite'], note: 'Évite le bleu hôpital + dégradé pastel médical ; privilégier la lisibilité clinique.' },
  saas: { palettes: ['ardoise-cobalt', 'encre-ambre'], note: 'Évite le hero centré + 3 cartes + dégradé violet.' },
  sport: { palettes: ['encre-ambre'], note: 'Évite le noir carbone + néon fluo ; tirer la palette du terrain réel.' },
  media: { palettes: ['papier-rouille'], note: 'Évite le look newsletter crème + terracotta automatique.' },
  commerce: { palettes: ['beton-vermillon'], note: 'Évite les pastilles promotionnelles partout.' },
};

const rng = mulberry32(seed);
const pick = (arr) => arr[Math.floor(rng() * arr.length)];

const excluded = new Set((ORNIERES[categorie] || {}).palettes || []);
const allowedPalettes = PALETTES.filter((p) => !excluded.has(p.id));

const result = {
  seed,
  categorie,
  orniereEvitee: (ORNIERES[categorie] || {}).note || 'Éviter le hero centré à 3 cartes et le look SaaS par défaut.',
  palette: pick(allowedPalettes.length ? allowedPalettes : PALETTES),
  typographie: pick(TYPOS),
  composition: pick(COMPOSITIONS),
  procedeAccent: pick(ACCENTS),
};

if (jsonOut) {
  console.log(JSON.stringify(result, null, 2));
} else {
  console.log(`Tirage direction artistique (seed=${result.seed}, catégorie=${result.categorie})`);
  console.log(`- Ornière écartée : ${result.orniereEvitee}`);
  console.log(`- Palette         : ${result.palette.nom} — ${result.palette.note}`);
  console.log(`- Typographie     : ${result.typographie.nom}`);
  console.log(`- Composition     : ${result.composition.nom}`);
  console.log(`- Procédé fort    : ${result.procedeAccent.nom}`);
}
