import Vector2D from "./Vector2D.js";

export default class TerrainRenderer2D {
  constructor({
    terrain,
    ctx,
    cellSize,
    freeColor,
    wallColor,
    destinationStyle,
    flowStyle,
  }) {
    this.terrain = terrain;
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.freeColor = freeColor;
    this.wallColor = wallColor;
    this.destinationStyle = destinationStyle;
    this.flowStyle = flowStyle;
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

  // Une flèche par case accessible, orientée vers la case suivante du chemin
  drawFlow() {
    this.ctx.strokeStyle = this.flowStyle.color;
    this.ctx.lineWidth = this.flowStyle.lineWidth;

    this.terrain.getMatrix2D().forEach((row, col) => {
      const cell = { row, col };
      const nextCell = this.terrain.getNextCell(cell);
      if (nextCell === null || this.terrain.isDestination(cell)) return;
      this.drawArrow(cell, nextCell);
    });
  }

  drawArrow(from, to) {
    const start = this.cellCenter(from);
    const end = this.cellCenter(to);
    const angle = Math.atan2(end.y - start.y, end.x - start.x);
    const length = this.cellSize * this.flowStyle.lengthRatio;
    const head = length * 0.6;

    this.ctx.save();
    this.ctx.translate(start.x, start.y);
    this.ctx.rotate(angle);
    this.ctx.beginPath();
    this.ctx.moveTo(-length, 0);
    this.ctx.lineTo(length, 0);
    this.ctx.lineTo(length - head, -head);
    this.ctx.moveTo(length, 0);
    this.ctx.lineTo(length - head, head);
    this.ctx.stroke();
    this.ctx.restore();
  }
}
