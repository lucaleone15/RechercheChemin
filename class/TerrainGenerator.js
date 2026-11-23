import AutomatonWithPathfinding from "./AutomatonWithPathfinding.js";

export default class TerrainGenerator {
  constructor(terrainConfig) {
    this.terrainConfig = terrainConfig;
  }

  generate(rows, cols) {
    let terrain;
    // Regénère tant que le terrain n'a aucune case libre
    do {
      terrain = this.generateOnce(rows, cols);
    } while (terrain.getRandomFreeCell() === null);
    return terrain;
  }

  generateOnce(rows, cols) {
    const { aliveProbability, birth, survival, generations } =
      this.terrainConfig;
    const terrain = new AutomatonWithPathfinding({
      rows,
      cols,
      aliveProbability,
      birth,
      survival,
    });
    for (let generation = 0; generation < generations; generation++) {
      terrain.applyRule();
    }
    return terrain;
  }
}
