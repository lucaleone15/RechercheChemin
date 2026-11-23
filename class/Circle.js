import Vector2D from './Vector2D.js';

export default class Circle {

  constructor({position, radius, color, opacity = 1}) {
    if (!Vector2D.isVector2D(position)) throw new TypeError('Position must be a Vector2D instance');

    this.radius = radius;
    this.position = position;
    this.color = color;
    this.opacity = opacity;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2, false);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.opacity;
    ctx.fill();
    ctx.closePath();
    ctx.globalAlpha = 1;
  }

}
