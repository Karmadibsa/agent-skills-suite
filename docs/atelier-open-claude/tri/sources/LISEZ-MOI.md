# Sources de l'outil de tri
Non versionnées (volumineuses, tierces) : `shadcn-index.json` (https://ui.shadcn.com/r/index.json), `shadcn-registries.json` (https://ui.shadcn.com/r/registries.json), `component-gallery.json` (via `recuperer_component_gallery.py`).
`build.py` ignore les sources absentes et génère `data.js` avec les décks disponibles (suite de skills toujours présente).
