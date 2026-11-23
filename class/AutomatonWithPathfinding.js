import Automaton from "./Automaton.js";
import { randomInt } from "../lib/math.js";

export default class AutomatonWithPathfinding extends Automaton {
  constructor(options) {
    super(options);
    this.flowMap = null;
  }

  isFree(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  canMoveBetween(from, to) {
    const isDiagonal = from.row !== to.row && from.col !== to.col;
    if (!isDiagonal) return true;
    return this.isFree(from.row, to.col) && this.isFree(to.row, from.col);
  }

  getWalkableNeighbors({ row, col }) {
    const from = { row, col };
    return this.matrix
      .getNeighborhoodIndexes(row, col)
      .map(([nextRow, nextCol]) => ({ row: nextRow, col: nextCol }))
      .filter(
        (to) => this.isFree(to.row, to.col) && this.canMoveBetween(from, to),
      );
  }

  initFlowMap() {
    this.flowMap = Array.from({ length: this.rows }, () =>
      Array(this.cols).fill(null),
    );
  }

  flowFieldTo(row, col) {
    this.initFlowMap();
    const destination = { row, col };
    const frontier = [destination];
    this.flowMap[row][col] = destination;

    for (let index = 0; index < frontier.length; index++) {
      const cell = frontier[index];

      for (const next of this.getWalkableNeighbors(cell)) {
        if (this.flowMap[next.row][next.col] !== null) continue;
        this.flowMap[next.row][next.col] = cell;
        frontier.push(next);
      }
    }
  }

  getNextCell({ row, col }) {
    return this.flowMap?.[row][col] ?? null;
  }

  hasPathFrom(cell) {
    return this.getNextCell(cell) !== null;
  }

  isDestination(cell) {
    const next = this.getNextCell(cell);
    return next !== null && next.row === cell.row && next.col === cell.col;
  }

  getRandomFreeCell() {
    const freeCells = [];
    this.matrix.forEach((row, col) => {
      if (this.isFree(row, col)) freeCells.push({ row, col });
    });
    if (freeCells.length === 0) return null;
    return freeCells[randomInt(0, freeCells.length - 1)];
  }
}
