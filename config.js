export const CONFIG = {
  cellSize: 20,

  terrain: {
    aliveProbability: 0.55,
    generations: 8,
    birth: [6, 7, 8],
    survival: [3, 4, 5, 6, 7, 8],
    freeColor: "#e8dcb5",
    wallColor: "#2b2d42",
  },

  circle: {
    color: "tomato",
    radiusRatio: 0.35, // rayon = cellSize * radiusRatio, pour tenir dans une case
    speed: 0.2, // pixels par milliseconde
  },

  destination: {
    reachableColor: "gold",
    unreachableColor: "crimson",
    sizeRatio: 0.4, // taille du repère = cellSize * sizeRatio
    lineWidth: 3, // épaisseur du trait, en pixels
  },

  flow: {
    color: "rgba(0, 0, 0, 0.45)",
    lineWidth: 1.5,
    lengthRatio: 0.3, // demi-longueur de la flèche = cellSize * lengthRatio
    headRatio: 0.6, // taille de la pointe = demi-longueur * headRatio
  },
};
