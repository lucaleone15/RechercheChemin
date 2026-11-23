import AutomatonWithPathfinding from "./class/AutomatonWithPathfinding.js";
import StageRenderer2D from "./class/StageRenderer2D.js";
import CircleOnGrid from "./class/CircleOnGrid.js";
import { CONFIG } from "./config.js";

const { cellSize, terrain } = CONFIG;

const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const rows = Math.floor(canvas.height / cellSize);
const cols = Math.floor(canvas.width / cellSize);

const stage = new AutomatonWithPathfinding({
  rows,
  cols,
  aliveProbability: terrain.aliveProbability,
  birth: terrain.birth,
  survival: terrain.survival,
});

for (let generation = 0; generation < terrain.generations; generation++) {
  stage.applyRule();
}

stage.getMatrix2D().forEach((row, col) => {
  ctx.fillStyle = stage.isAlive(row, col)
    ? terrain.freeColor
    : terrain.wallColor;
  ctx.fillRect(col * cellSize, row * cellSize, cellSize - 1, cellSize - 1);
});

const renderer = new StageRenderer2D({
  stage,
  ctx,
  cellSize,
  freeColor: terrain.freeColor,
  wallColor: terrain.wallColor,
});

const startCell = stage.getRandomFreeCell();

const circle = new CircleOnGrid({
  cell: startCell,
  position: renderer.cellCenter(startCell),
  radius: cellSize * CONFIG.circle.radiusRatio,
  color: CONFIG.circle.color,
});

renderer.clear();
renderer.drawStage();
circle.draw(ctx);
