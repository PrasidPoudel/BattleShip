import { Ship, GameBoard } from "../src/scripts/classes";
let S = new Ship(2, 0, false);
let S2 = new Ship(8, 0, false);
let Board = new GameBoard();
test("Check if Boat fits", () => {
  let [y, x] = [0, 2];
  expect(Board.doesShipFit(x, S2)).toBe(true);
});
test("Attack on Ship", () => {
  Board.PlaceShipXAxis(S, [0, 2]);
  expect(Board.receiveAttack([0, 2])).toBe(1);
});
test("Attack on Axis of same boat", () => {
  expect(Board.receiveAttack([0, 3])).toBe(2);
});
test("Is Ship Drowned", () => {
  expect(Board.board[0][2].isSunken()).toBe(true);
});
test("Does Ship Exist", () => {
  expect(Board.doesShipExistX([0, 2], S2)).toBe(true);
});
test("On OverFlow", () => {
  expect(Board.PlaceShipXAxis(S2, [10, 10])).toBe(0);
});
