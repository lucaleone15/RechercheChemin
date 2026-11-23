import Circle from "./Circle.js";

export default class CircleOnGrid extends Circle {
  constructor({ cell, terrain, renderer, tweens, speed, ...circleOptions }) {
    super(circleOptions);
    this.cell = cell;
    this.terrain = terrain;
    this.renderer = renderer;
    this.tweens = tweens;
    this.speed = speed;
    this.moveTween = null; // seule tween de déplacement active (null au repos)
  }

  get isMoving() {
    return this.moveTween !== null;
  }

  isOn({ row, col }) {
    return this.cell.row === row && this.cell.col === col;
  }

  followFlow() {
    if (this.isMoving) return;
    this.moveToNextCell();
  }

  // Anime le cercle vers la case suivante, puis enchaîne jusqu'à la destination
  moveToNextCell() {
    const nextCell = this.terrain.getNextCell(this.cell);
    // Plus de case suivante : on est arrivé (ou aucun chemin)
    if (nextCell === false) {
      this.moveTween = null;
      return;
    }

    // Copie : le point de départ du lerp reste fixe pendant toute la tween
    const start = this.position.clone();
    const end = this.renderer.cellCenter(nextCell);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);

    this.moveTween = this.tweens.create({
      dur: distance / this.speed, // une diagonale est plus longue, donc plus lente
      ease: "linear",
      animate: (progress) => {
        this.position = start.clone().lerp(end, progress);
      },
      onComplete: () => {
        this.cell = nextCell;
        this.moveToNextCell();
      },
    });
  }
}
