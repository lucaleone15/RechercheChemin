import Automaton from "./Automaton.js";
import { randomInt } from "../lib/math.js";

// Terrain : une cellule vivante est libre (sol), une cellule morte est un mur.
export default class AutomatonWithPathfinding extends Automaton {
  constructor(options) {
    super(options);
    this.flowMap = null;
  }

  isFree(row, col) {
    return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
  }

  canMoveBetween(from, to) {
    // En diagonale, les deux cases qui bordent le déplacement doivent être
    // libres, pour ne pas couper le coin d'un mur.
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

  // Parcours en largeur depuis la destination.
  // flowMap[row][col] = case suivante vers la destination (elle-même pour la
  // destination), ou null pour un mur ou une case inaccessible.
  flowFieldTo(row, col) {
    this.initFlowMap();
    const destination = { row, col };
    // File des cases à visiter (la "frontière" du parcours en largeur)
    const cellsToVisit = [destination];
    this.flowMap[row][col] = destination;

    for (let index = 0; index < cellsToVisit.length; index++) {
      const cell = cellsToVisit[index];

      for (const next of this.getWalkableNeighbors(cell)) {
        if (this.flowMap[next.row][next.col] !== null) continue;
        // On retient d'où on vient : c'est le prochain pas vers la destination
        this.flowMap[next.row][next.col] = cell;
        cellsToVisit.push(next);
      }
    }
  }

  // Case suivante vers la destination, ou null s'il n'y a aucun chemin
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
