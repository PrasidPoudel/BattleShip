import { GameBoard, Ship } from "./classes";
import { dialogShip } from ".";
import { PlayerShips } from "./determineShips";
let RotateButton = document.querySelector(".rotate");
let ChangeAxis = 0;
const Err = document.querySelector(".err-msg");
let CurrentShip = PlayerShips.shift(); //We Take the First Ship
let ShipPlacement = new GameBoard();
RotateButton.addEventListener("click", () => {
  ChangeAxis++;
});
let NameBoats = [
  "Carrier",
  "BattleShip",
  "Destroyer",
  "SubMarine",
  "PatrolBoat",
];
let boat = NameBoats.shift();
function GetPosition(_element) {
  return [
    parseInt(_element.getAttribute("col")),
    parseInt(_element.getAttribute("row")),
  ];
}
function GetCurrentAxis() {
  if (ChangeAxis % 2 === 0) return "X";
  else return "Y";
}
function SpanXAxis(Ship, [y, x]) {
  if (Ship == null) return;
  for (let i = 0; i < Ship.length; i++) {
    let CurrentEdge = document.querySelector(
      `.StartingSquare[row="${x + i}"][col="${y}"]`
    );
    if (CurrentEdge == null) return;
    CurrentEdge.style.backgroundColor = `rgb(133, 255, 179)`;
  }
}
function SpanYAxis(Ship, [y, x]) {
  if (Ship == null) return;
  for (let i = 0; i < Ship.length; i++) {
    let CurrentEdge = document.querySelector(
      `.StartingSquare[col="${y + i}"][row="${x}"]`
    );

    if (CurrentEdge == null) continue;
    CurrentEdge.style.backgroundColor = `rgb(133, 255, 179)`;
  }
}

function RemoveYColor() {
  let CurrentEdge = document.querySelectorAll(`.StartingSquare`);
  CurrentEdge.forEach(
    (element) => (element.style.backgroundColor = `rgb(221,221,221)`)
  );
}
function RemoveXColor() {
  let CurrentEdge = document.querySelectorAll(`.StartingSquare`);
  CurrentEdge.forEach(
    (element) => (element.style.backgroundColor = `rgb(221,221,221)`)
  );
}

Err.close();
function ShowError() {
  Err.showModal();
}
const CloseModal = document.querySelector(".close");
CloseModal.addEventListener("click", (event) => {
  Err.close();
});
function PlaceXAxis(Ship, [y, x]) {
  if (Ship == null) return;
  let PlacementList = [];
  for (let i = 0; i < Ship.length; i++) {
    let PlayerBoard = document.querySelector(
      `.PlayerSquare[row="${x + i}"][col="${y}"]`
    );
    PlacementList.push(PlayerBoard);
    ShipPlacement.board[y][x + i] = Ship;
  }
  return PlacementList;
}
function PlaceYAxis(Ship, [y, x]) {
  let PlacementList = [];
  for (let i = 0; i < Ship.length; i++) {
    let PlayerBoard = document.querySelector(
      `.PlayerSquare[row="${x}"][col="${y + i}"]`
    );
    PlacementList.push(PlayerBoard);
    ShipPlacement.board[y + i][x] = Ship;
  }
  return PlacementList;
}
function ToggleTheShip() {
  const ShipPlacementSquares = document.querySelectorAll(".StartingSquare");
  ShipPlacementSquares.forEach((square) => {
    square.addEventListener("mouseover", (event) => {
      if (CurrentShip == null) dialogShip.close();
      let [y, x] = GetPosition(square);
      let Axis = GetCurrentAxis();
      if (Axis === "X") SpanXAxis(CurrentShip, [y, x]);
      else if (Axis === "Y") SpanYAxis(CurrentShip, [y, x]);
    });
    square.addEventListener("mouseleave", () => {
      if (CurrentShip == null) dialogShip.close();
      let [y, x] = GetPosition(square);
      let Axis = GetCurrentAxis();
      if (Axis === "X") RemoveXColor(CurrentShip, [y, x]);
      else if (Axis === "Y") RemoveYColor(CurrentShip, [y, x]);
    });
    square.addEventListener("click", () => {
      if (CurrentShip == null) return;
      let [y, x] = GetPosition(square);
      let Axis = GetCurrentAxis();
      if (Axis === "X") {
        if (ShipPlacement.doesShipFit(x, CurrentShip) === false) {
          ShowError();
          return;
        }
        if (ShipPlacement.doesShipExistX([y, x], CurrentShip) == true) {
          alert("Ship Already Exists Here");
          return;
        }
        let BoardList = PlaceXAxis(CurrentShip, [y, x]);
        if (BoardList === 1) return;
        GiveEffects(BoardList);
        CurrentShip = PlayerShips.shift();
        boat = NameBoats.shift();
        ShowBoatNames(boat);
      } else if (Axis === "Y") {
        if (ShipPlacement.doesShipFit(y, CurrentShip) === false) {
          ShowError();
          return;
        }
        if (ShipPlacement.doesShipExistY([y, x], CurrentShip) == true) {
          alert("Ship Already Exists Here");
          return;
        }
        let BoardList = PlaceYAxis(CurrentShip, [y, x]);
        if (BoardList === 1) return;
        GiveEffects(BoardList);
        CurrentShip = PlayerShips.shift();
        boat = NameBoats.shift();
        ShowBoatNames(boat);
      }
      if (CurrentShip == null || CurrentShip == undefined) {
        dialogShip.close();
        return;
      }
    });
  });
}
export { ToggleTheShip };
function GiveEffects(NodeList) {
  NodeList.forEach((_element) => {
    _element.style.backgroundColor = `rgb(68, 68, 68)`;
  });
}
function ShowBoatNames(name) {
  let div = document.querySelector(".ship-msg");
  div.textContent = `Place your ${name}`;
}
export { PlaceXAxis, PlaceYAxis, ShipPlacement, GetPosition };
