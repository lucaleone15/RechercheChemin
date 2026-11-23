import TerrainGenerator from "./TerrainGenerator.js";
import TerrainRenderer2D from "./TerrainRenderer2D.js";
import CircleOnGrid from "./CircleOnGrid.js";
import PointerInput from "./PointerInput.js";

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
    });

    this.circle = this.createCircle(config);

    new PointerInput(canvas, (position) => this.onPress(position));
  }

  createCircle(config) {
    const cell = this.terrain.getRandomFreeCell();
    return new CircleOnGrid({
      cell,
      position: this.renderer.cellCenter(cell),
      radius: config.cellSize * config.circle.radiusRatio,
      color: config.circle.color,
    });
  }

  isValidDestination(cell) {
    if (cell === null) return false;
    return this.terrain.isFree(cell.row, cell.col);
  }

  onPress(position) {
    const cell = this.renderer.cellAt(position.x, position.y);
    if (!this.isValidDestination(cell)) return;

    this.terrain.flowFieldTo(cell.row, cell.col);
    console.log(
      "chemin possible :",
      this.terrain.hasPathFrom(this.circle.cell),
    );
  }

  update(dt) {
    // Vide pour l'instant : les tweens seront mises à jour ici (étape suivante)
  }

  draw() {
    this.renderer.clear();
    this.renderer.drawTerrain();
    this.circle.draw(this.ctx);
  }
}
