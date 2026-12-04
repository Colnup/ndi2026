# Musée des réussites de l'Humanité · 2006–2046

Notre réponse au sujet de la **Nuit de l'Info 2026** : un musée en fausse 3D à parcourir dans le navigateur, entre inventions bien réelles, souvenirs du futur et quelques clins d'œil.

Défi annexe : tenir dans l'image Docker la plus petite possible. Le serveur, page comprise, pèse **environ 18 Ko**.

## Lancer

```sh
docker compose up
```

Puis ouvrir <http://localhost:8080>. Rien n'est chargé depuis Internet : le musée fonctionne hors ligne (seuls les liens « en savoir plus » de certaines fiches en ont besoin).

Sans Compose :

```sh
docker build -t ndi2026 .
docker run --rm -p 8080:80 ndi2026
# OU
docker run --rm -p 8080:80 colnup/ndi2026
```

Note : afin de minimiser la taille de l'image, la commande run ne produira aucune sortie terminal.

## Visiter

| Action | Clavier et souris | Écran tactile |
|---|---|---|
| Se déplacer | ZQSD ou flèches (Maj pour courir) | flèches à l'écran |
| Regarder | souris | glisser |
| Lire une œuvre | clic droit | toucher |
| Casser des planches | clic gauche | toucher |
| Pause | Échap | |

Le panneau au bout du premier couloir indique l'exposition permanente (à gauche) et l'exposition temporaire « reliques d'internet » (à droite). Le compteur suit les œuvres lues : allez toutes les chercher, tous les murs ne sont pas solides…

## Comment tient-on en 18 Ko ?

- Image `FROM scratch` : un seul binaire, ni système ni bibliothèque.
- Serveur HTTP écrit à la main en assembleur x86-64 (`server.asm`).
- Une seule page, compressée à la construction puis embarquée dans le binaire avec ses en-têtes.
- JavaScript regroupé (esbuild), minifié (terser), puis compacté avec le CSS (Roadroller) et zopfli.
- CSS écrit à la main, sans framework.
- Toutes les images dans un atlas WebP sans perte (`tools/atlas.mjs`).

## Développer

Servir le dossier avec n'importe quel serveur statique, sans étape de build :

```sh
python3 -m http.server
```

| Commande | Effet |
|---|---|
| `just` | construit l'image et la lance |
| `just html` | exporte la page seule dans `dist/index.html` |
| `node tests/maze.test.mjs` | vérifie le plan, les œuvres et le moteur |
| `npm ci && node tools/atlas.mjs` | régénère l'atlas après un changement dans `assets/` |

Organisation : `content/` (plan, œuvres, textures), `engine/` (rendu), `components/` et `pages/` (interface), `assets/` (sprites 32×32).
