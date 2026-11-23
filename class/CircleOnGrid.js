import Circle from "./Circle.js";

export default class CircleOnGrid extends Circle {
  constructor({ cell, ...circleOptions }) {
    super(circleOptions);
    this.cell = cell;
  }
}
