import Automaton from "./Automaton.js";

export default class AutomatonWithPathfinding extends Automaton {

    isFree(row, col) {
        return this.matrix.isValidIndex(row, col) && this.isAlive(row, col);
    }

    canMoveBetween(from, to) {
        const isDiagonal = from.row !== to.row && from.col !== to.col;
        if(!isDiagonal) return true;
        return this.isFree(from.row, to.col) && this.isFree(to.row, from.col);
    }

    getWalkableNeighbors({row, col}){
        const from = {row, col};
        return this.matrix.getNeighborhoodIndexes(row, col)
        .map(([nextRow, nextCol]) => ({row: nextRow, col: nextCol}))
        .filter(to => this.isFree(to.row, to.col) && this.canMoveBetween(from, to));
    }
}