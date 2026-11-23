import TerrainGenerator from "./TerrainGenerator.js";
import TerrainRenderer2D from "./TerrainRenderer2D.js";
import CircleOnGrid from "./CircleOnGrid.js";
import PointerInput from "./PointerInput.js";
import Tweens from "./Tweens.js";

export default class Game {
  constructor(canvas, config) {
    this.ctx = canvas.getContext("2d");
    this.config = config;
    this.tweens = new Tweens();
    this.showFlow = false;

    this.newTerrain();

    new PointerInput(canvas, (position) => this.onPress(position));
  }

  newTerrain() {
    this.tweens.deleteAll(); // arrête un éventuel trajet en cours
    this.terrain = this.createTerrain();
    this.renderer = this.createRenderer();
    this.destination = null;
    this.circle = this.createCircle();
  }

  createTerrain() {
    const rows = Math.floor(this.ctx.canvas.height / this.config.cellSize);
    const cols = Math.floor(this.ctx.canvas.width / this.config.cellSize);
    return new TerrainGenerator(this.config.terrain).generate(rows, cols);
  }

  createRenderer() {
    return new TerrainRenderer2D({
      terrain: this.terrain,
      ctx: this.ctx,
      cellSize: this.config.cellSize,
      freeColor: this.config.terrain.freeColor,
      wallColor: this.config.terrain.wallColor,
      destinationStyle: this.config.destination,
      flowStyle: this.config.flow,
    });
  }

  createCircle() {
    const cell = this.terrain.getRandomFreeCell();
    return new CircleOnGrid({
      cell,
      position: this.renderer.cellCenter(cell),
      radius: this.config.cellSize * this.config.circle.radiusRatio,
      color: this.config.circle.color,
      terrain: this.terrain,
      renderer: this.renderer,
      tweens: this.tweens,
      speed: this.config.circle.speed,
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

    // Déjà à destination : rien à faire. Sinon, un chemin existe-t-il ?
    const reachable =
      this.circle.isOn(cell) || this.terrain.hasPathFrom(this.circle.cell);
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
    // Ordre de dessin : terrain, flèches, destination, puis cercle par-dessus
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
