import TerrainGenerator from "./class/TerrainGenerator.js";
import TerrainRenderer2D from "./class/TerrainRenderer2D.js";
import CircleOnGrid from "./class/CircleOnGrid.js";
import Tweens from "./class/Tweens.js";
import { CONFIG } from "./config.js";

const canvas = document.querySelector("canvas");
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
const ctx = canvas.getContext("2d");
const tweens = new Tweens();

// État de la partie, remplacé à chaque nouveau terrain
let terrain;
let renderer;
let circle;
let destination = null;
let showFlow = false;

function createTerrain() {
  const rows = Math.floor(canvas.height / CONFIG.cellSize);
  const cols = Math.floor(canvas.width / CONFIG.cellSize);
  return new TerrainGenerator(CONFIG.terrain).generate(rows, cols);
}

function createRenderer() {
  return new TerrainRenderer2D({
    terrain,
    ctx,
    cellSize: CONFIG.cellSize,
    freeColor: CONFIG.terrain.freeColor,
    wallColor: CONFIG.terrain.wallColor,
    destinationStyle: CONFIG.destination,
    flowStyle: CONFIG.flow,
  });
}

function createCircle() {
  const cell = terrain.getRandomFreeCell();
  return new CircleOnGrid({
    cell,
    position: renderer.cellCenter(cell),
    radius: CONFIG.cellSize * CONFIG.circle.radiusRatio,
    color: CONFIG.circle.color,
    terrain,
    renderer,
    tweens,
    speed: CONFIG.circle.speed,
  });
}

function newTerrain() {
  tweens.deleteAll(); // arrête un éventuel trajet en cours
  terrain = createTerrain();
  renderer = createRenderer();
  destination = null;
  circle = createCircle();
}

function isValidDestination(cell) {
  if (cell === null) return false;
  return terrain.isFree(cell.row, cell.col);
}

function onPress(position) {
  // Pendant un trajet, les nouvelles destinations sont ignorées
  if (circle.isMoving) return;
  const cell = renderer.cellAt(position.x, position.y);
  if (!isValidDestination(cell)) return;

  terrain.flowFieldTo(cell.row, cell.col);

  // Déjà à destination : rien à faire. Sinon, un chemin existe-t-il ?
  const reachable = circle.isOn(cell) || terrain.hasPathFrom(circle.cell);
  destination = { cell, reachable };
  if (reachable) circle.followFlow();
}

function update(dt) {
  tweens.update(dt);
}

function draw() {
  // Ordre de dessin : terrain, flèches, destination, puis cercle par-dessus
  renderer.clear();
  renderer.drawTerrain();
  if (showFlow) renderer.drawFlow();
  if (destination !== null) {
    renderer.drawDestination(destination.cell, destination.reachable);
  }
  circle.draw(ctx);
}

// Câblage : entrées, boutons et boucle
newTerrain();
canvas.addEventListener("pointerdown", (event) => {
  onPress({ x: event.clientX, y: event.clientY });
});

const flowToggle = document.getElementById("toggle-flow");
flowToggle.addEventListener("change", () => {
  showFlow = flowToggle.checked;
});

document.getElementById("new-terrain").addEventListener("click", newTerrain);

MainLoop.setUpdate(update).setDraw(draw).start();
