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

  isDiagonal(from, to) {
    return from.row !== to.row && from.col !== to.col;
  }

  canMoveBetween(from, to) {
    // En diagonale, les deux cases qui bordent le déplacement doivent être
    // libres, pour ne pas couper le coin d'un mur.
    if (!this.isDiagonal(from, to)) return true;
    return this.isFree(from.row, to.col) && this.isFree(to.row, from.col);
  }

  getWalkableNeighbors({ row, col }) {
    const from = { row, col };
    return this.matrix
      .getNeighborhoodIndexes(row, col)
      .map(([nextRow, nextCol]) => ({ row: nextRow, col: nextCol }))
      .filter(
        (to) => this.isFree(to.row, to.col) && this.canMoveBetween(from, to),
      )
      .sort((a, b) => this.isDiagonal(from, a) - this.isDiagonal(from, b)); // côtés avant diagonales
  }

  initFlowMap() {
    this.flowMap = Array.from({ length: this.rows }, () =>
      Array(this.cols).fill(false),
    );
  }

  // Parcours en largeur depuis la destination.
  // flowMap[row][col] = case suivante vers la destination, ou false s'il n'y en
  // a pas : à destination, sur un mur ou sur une case inaccessible.
  flowFieldTo(row, col) {
    this.initFlowMap();
    const destination = { row, col };
    // File des cases à visiter (la "frontière" du parcours en largeur)
    const cellsToVisit = [destination];
    // Marquée visitée pendant l'exploration, remise à false à la fin
    this.flowMap[row][col] = destination;

    for (let index = 0; index < cellsToVisit.length; index++) {
      const cell = cellsToVisit[index];

      for (const next of this.getWalkableNeighbors(cell)) {
        if (this.flowMap[next.row][next.col] !== false) continue;
        // On retient d'où on vient : c'est le prochain pas vers la destination
        this.flowMap[next.row][next.col] = cell;
        cellsToVisit.push(next);
      }
    }
    this.flowMap[row][col] = false;
  }

  // Case suivante vers la destination, ou false s'il n'y en a pas
  getNextCell({ row, col }) {
    return this.flowMap?.[row][col] ?? false;
  }

  hasPathFrom(cell) {
    return this.getNextCell(cell) !== false;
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
