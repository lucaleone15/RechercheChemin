import Game from "./class/Game.js";
import { CONFIG } from "./config.js";

const canvas = document.querySelector("canvas");
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

const game = new Game(canvas, CONFIG);

const flowToggle = document.getElementById("toggle-flow");
flowToggle.addEventListener("change", () =>
  game.setFlowVisible(flowToggle.checked),
);

document
  .getElementById("new-terrain")
  .addEventListener("click", () => game.newTerrain());

MainLoop.setUpdate((dt) => game.update(dt))
  .setDraw(() => game.draw())
  .start();
