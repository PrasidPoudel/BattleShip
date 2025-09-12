import { GameBoard, Ship } from "./classes";
import { ComputerShips } from "./determineShips";
let CurrentShip = ComputerShips.shift();
let ComputerBoard = new GameBoard();
function GetAxis(axis) {
  if (axis === 0) return "X";
  return "Y";
}
function getRandomInt(max) {
  return Math.floor(Math.random() * max);
}
function GetRandomCoordinate(maxX, maxY) {
  let x = Math.floor(Math.random() * maxX);
  let y = Math.floor(Math.random() * maxY);
  return [y, x];
}
function PlaceComputerBoats() {
  while (CurrentShip != null) {
    let Axis = GetAxis(getRandomInt(2));
    let [y, x] = GetRandomCoordinate(10, 10);
    if (Axis === "X") {
      if (ComputerBoard.doesShipFit(x, CurrentShip) === false) continue;
      if (ComputerBoard.doesShipExistX([y, x], CurrentShip) === true) continue;
      ComputerBoard.PlaceShipXAxis(CurrentShip, [y, x]);
    } else if (Axis === "Y") {
      if (ComputerBoard.doesShipFit(y, CurrentShip) === false) continue;
      if (ComputerBoard.doesShipExistY([y, x], CurrentShip) === true) continue;
      ComputerBoard.PlaceShipYAxis(CurrentShip, [y, x]);
    }

    CurrentShip = ComputerShips.shift();
  }
}
export { PlaceComputerBoats, ComputerBoard, GetRandomCoordinate, getRandomInt };
