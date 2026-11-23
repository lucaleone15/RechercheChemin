export default class PointerInput {
  constructor(canvas, onPress) {
    canvas.addEventListener("pointerdown", (event) => {
      onPress({ x: event.clientX, y: event.clientY });
    });
  }
}
