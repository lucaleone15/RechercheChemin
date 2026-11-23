import Circle from "./Circle.js";

export default class CircleOnGrid extends Circle {
  constructor({ cell, terrain, renderer, tweens, speed, ...circleOptions }) {
    super(circleOptions);
    this.cell = cell;
    this.terrain = terrain;
    this.renderer = renderer;
    this.tweens = tweens;
    this.speed = speed;
    this.moveTween = null;
  }

  get isMoving() {
    return this.moveTween !== null;
  }

  followFlow() {
    if (this.isMoving) return;
    this.moveToNextCell();
  }

  moveToNextCell() {
    const nextCell = this.terrain.getNextCell(this.cell);
    if (nextCell === null || this.terrain.isDestination(this.cell)) {
      this.moveTween = null;
      return;
    }

    const start = this.position.clone();
    const end = this.renderer.cellCenter(nextCell);
    const distance = Math.hypot(end.x - start.x, end.y - start.y);

    this.moveTween = this.tweens.create({
      dur: distance / this.speed,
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
