import Vector2D from "./Vector2D.js";

export default class TerrainRenderer2D {
  constructor({ terrain, ctx, cellSize, freeColor, wallColor }) {
    this.terrain = terrain;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.freeColor = freeColor;
    this.wallColor = wallColor;
  }

  clear() {
    this.ctx.canvas.width = this.ctx.canvas.clientWidth;
    this.ctx.canvas.height = this.ctx.canvas.clientHeight;
  }

  drawTerrain() {
    this.terrain.getMatrix2D().forEach((row, col) => {
      this.ctx.fillStyle = this.terrain.isAlive(row, col)
        ? this.freeColor
        : this.wallColor;
      this.ctx.fillRect(
        col * this.cellSize,
        row * this.cellSize,
        this.cellSize - 1,
        this.cellSize - 1,
      );
    });
  }

  cellCenter({ row, col }) {
    return new Vector2D({
      x: (col + 0.5) * this.cellSize,
      y: (row + 0.5) * this.cellSize,
    });
  }

  cellAt(x, y) {
    const row = Math.floor(y / this.cellSize);
    const col = Math.floor(x / this.cellSize);
    if (!this.terrain.matrix.isValidIndex(row, col)) return null;
    return { row, col };
  }
}
