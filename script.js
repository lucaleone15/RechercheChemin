import Automaton from "./class/Automaton"

const CELL_SIZE = 20;

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const rows = Math.floor(canvas.height / CELL_SIZE);
const cols = Math.floor(canvas.width / CELL_SIZE);

const stage = new Automaton({
    rows,
    cols,
    aliveProbability: 0.55,
    birth: [6, 7, 8],
    survival: [3, 4, 5, 6, 7, 8],
});

for (let generation = 0; generation < 8; generation++){
    stage.applyRule();
}

stage.getMatrix2D().forEach((row, col) => {
    ctx.fillStyle = stage.isAlive(row, col) ? '#e8dcb5' : '#2b2d42';
    ctx.fillRect(col * CELL_SIZE, row * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1)
})