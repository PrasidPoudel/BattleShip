class Ship {
  constructor(length, hitNumber = 0, isSunk = false) {
    this.length = length;
    this.hitNumber = hitNumber;
    this.isSunk = isSunk;
  }
  hit() {
    return (this.hitNumber += 1);
  }
  isSunken() {
    if (this.hitNumber === this.length) return (this.isSunk = true);
    return (this.isSunk = false);
  }
}
class GameBoard {
  constructor() {
    this.board = Array.from({ length: 10 }, () => new Array(10).fill(null));
  }
  receiveAttack([y, x]) {
    if (this.board[y][x]) {
      this.board[y][x].hit();
    }
  }
  PlaceShipXAxis(Ship, [y, x]) {
    if (x < 0 || x > 9 || y < 0 || y > 9) return 0;
    if (x + Ship.length > 10) return;
    for (let i = 0; i < Ship.length; i++) {
      this.board[y][x + i] = Ship;
    }
  }
  PlaceShipYAxis(Ship, [y, x]) {
    if (x < 0 || x > 9 || y < 0 || y > 9) return 0;
    for (let i = 0; i < Ship.length; i++) {
      this.board[y + i][x] = Ship;
    }
  }
  doesShipExistX([y, x], Ship) {
    for (let i = 0; i < Ship.length; i++) {
      if (this.board[y][x + i]) return true;
    }
    return false;
  }
  doesShipExistY([y, x], Ship) {
    for (let i = 0; i < Ship.length; i++) {
      if (this.board[y + i][x]) return true;
    }
    return false;
  }
  doesShipFit(Axis, Ship) {
    if (Axis + Ship.length > 10) return false;
    return true;
  }
}
export { Ship, GameBoard };
