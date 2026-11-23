import Vector2D from "./Vector2D.js";

export default class TerrainRenderer2D {
  constructor({
    terrain,
    ctx,
    cellSize,
    freeColor,
    wallColor,
    destinationStyle,
  }) {
    this.terrain = terrain;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.freeColor = freeColor;
    this.wallColor = wallColor;
    this.destinationStyle = destinationStyle;
  }

  // Réaffecter la taille du canvas l'efface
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

  // Case -> position du centre de la case sur le canvas
  cellCenter({ row, col }) {
    return new Vector2D({
      x: (col + 0.5) * this.cellSize,
      y: (row + 0.5) * this.cellSize,
    });
  }

  // Position sur le canvas -> case, ou null hors de la grille
  cellAt(x, y) {
    const row = Math.floor(y / this.cellSize);
    const col = Math.floor(x / this.cellSize);
    if (!this.terrain.getMatrix2D().isValidIndex(row, col)) return null;
    return { row, col };
  }

  drawDestination(cell, reachable) {
    const center = this.cellCenter(cell);
    const style = this.destinationStyle;
    const size = this.cellSize * style.sizeRatio;

    this.ctx.lineWidth = style.lineWidth;
    this.ctx.beginPath();

    if (reachable) {
      this.ctx.strokeStyle = style.reachableColor;
      this.ctx.arc(center.x, center.y, size, 0, 2 * Math.PI);
    } else {
      this.ctx.strokeStyle = style.unreachableColor;
      this.ctx.moveTo(center.x - size, center.y - size);
      this.ctx.lineTo(center.x + size, center.y + size);
      this.ctx.moveTo(center.x + size, center.y - size);
      this.ctx.lineTo(center.x - size, center.y + size);
    }

    this.ctx.stroke();
  }
}
