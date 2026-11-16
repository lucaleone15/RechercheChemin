export function moduloEuclidian(op1, op2) {
  return ((op1 % op2) + op2) % op2;
}

// Entier aléatoire dans [min, max] (bornes incluses)
export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
