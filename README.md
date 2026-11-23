# Projet 1 : Recherche de chemin

Un terrain de type caverne est généré avec un automate cellulaire. Un cercle y est posé et rejoint, en contournant les murs, la destination choisie au clic ou au toucher. Le trajet est animé par interpolation (tweens et `lerp`).

## Lancer le projet

Le projet utilise des modules ES : il faut un serveur HTTP local (ouvrir `index.html` directement ne fonctionne pas).

```sh
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite (en général `http://localhost:5173`).

## Principe

1. **Terrain** : grille initialisée avec une probabilité de 0.55, puis 8 générations de la règle `B678/S345678`. Cellule vivante = libre, cellule morte = mur. Le terrain est calculé une fois et reste fixe. Si aucune cellule n'est libre, un autre terrain est généré.
2. **Recherche de chemin** : parcours en largeur (BFS) depuis la destination. Il remplit une `flowMap` qui indique, pour chaque cellule accessible, la cellule suivante à rejoindre. Voisinage de Moore, sans passage d'un bord à l'autre ; une diagonale n'est permise que si les deux cellules qui la bordent sont libres.
3. **Déplacement** : le cercle lit la `flowMap` case par case. Chaque segment est une tween de 0 à 1 qui sert de progression à `lerp`. La durée vaut `distance / vitesse`, donc une diagonale dure plus longtemps. Une seule tween de déplacement est active à la fois.
4. **Interaction** : `pointerdown` choisit la destination. Les contacts hors grille, sur un mur ou pendant un trajet sont ignorés. La destination est affichée par un anneau (accessible) ou une croix (inaccessible, le cercle reste en place).

## Structure

```
index.html
style.css
script.js                       point d'entrée : canvas, Game, MainLoop
config.js                       tailles, couleurs, vitesse, règles du terrain
class/
  Automaton.js                  grille, règles B/S, génération suivante
  Matrix2D.js                   matrice 2D (accès, voisinages)
  AutomatonWithPathfinding.js   hérite d'Automaton : cases libres, voisins accessibles, BFS, flowMap
  TerrainGenerator.js           génère un terrain (règle, générations) avec au moins une case libre
  TerrainRenderer2D.js          dessin du terrain et de la destination, conversion cellule <-> canvas
  Circle.js                     cercle (position Vector2D, rayon, couleur)
  CircleOnGrid.js               hérite de Circle : mémorise sa cellule, se déplace avec les tweens
  PointerInput.js               écoute des clics et touchers
  Game.js                       relie le tout : choix de la destination, update, draw
  Vector2D.js                   vecteur 2D avec lerp (fourni)
  Tweens.js                     animations par interpolation (fourni)
lib/
  math.js                       moduloEuclidian, randomInt
  mainloop.min.js               boucle d'animation (MainLoop)
```

## Responsabilités

| Besoin | Classe |
|---|---|
| Générer le terrain | `TerrainGenerator` |
| Grille et recherche de chemin | `AutomatonWithPathfinding` |
| Dessin | `TerrainRenderer2D` |
| Animation du trajet | `CircleOnGrid` (avec `Tweens`) |
| Interactions | `PointerInput` |
| Orchestration | `Game` |

## Personnalisation

À compléter.
