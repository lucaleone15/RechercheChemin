import TerrainGenerator from "./TerrainGenerator.js";
import TerrainRenderer2D from "./TerrainRenderer2D.js";
import CircleOnGrid from "./CircleOnGrid.js";
import PointerInput from "./PointerInput.js";
import Tweens from "./Tweens.js";

export default class Game {
  constructor(canvas, config) {
    this.ctx = canvas.getContext("2d");

    const rows = Math.floor(canvas.height / config.cellSize);
    const cols = Math.floor(canvas.width / config.cellSize);
    this.terrain = new TerrainGenerator(config.terrain).generate(rows, cols);

    this.renderer = new TerrainRenderer2D({
      terrain: this.terrain,
      ctx: this.ctx,
      cellSize: config.cellSize,
      freeColor: config.terrain.freeColor,
      wallColor: config.terrain.wallColor,
      destinationStyle: config.destination,
      flowStyle: config.flow,
    });

    this.tweens = new Tweens();

    this.destination = null;

    this.circle = this.createCircle(config);

    new PointerInput(canvas, (position) => this.onPress(position));

    this.showFlow = false;
  }

  createCircle(config) {
    const cell = this.terrain.getRandomFreeCell();
    return new CircleOnGrid({
      cell,
      position: this.renderer.cellCenter(cell),
      radius: config.cellSize * config.circle.radiusRatio,
      color: config.circle.color,
      terrain: this.terrain,
      renderer: this.renderer,
      tweens: this.tweens,
      speed: config.circle.speed,
    });
  }

  isValidDestination(cell) {
    if (cell === null) return false;
    return this.terrain.isFree(cell.row, cell.col);
  }

  onPress(position) {
    // Pendant un trajet, les nouvelles destinations sont ignorées
    if (this.circle.isMoving) return;
    const cell = this.renderer.cellAt(position.x, position.y);
    if (!this.isValidDestination(cell)) return;

    this.terrain.flowFieldTo(cell.row, cell.col);

    const reachable = this.terrain.hasPathFrom(this.circle.cell);
    this.destination = { cell, reachable };
    if (reachable) this.circle.followFlow();
  }

  setFlowVisible(visible) {
    this.showFlow = visible;
  }

  update(dt) {
    this.tweens.update(dt);
  }

  draw() {
    // Ordre de dessin : terrain, destination, puis cercle par-dessus
    this.renderer.clear();
    this.renderer.drawTerrain();
    if (this.showFlow) this.renderer.drawFlow();
    if (this.destination !== null) {
      this.renderer.drawDestination(
        this.destination.cell,
        this.destination.reachable,
      );
    }
    this.circle.draw(this.ctx);
  }
}
