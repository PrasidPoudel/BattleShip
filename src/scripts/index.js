import { CreateGrid } from "./GameBoard";
import "../PageLayout/style.css";
import { PlayerShips, ComputerShips } from "./determineShips";
import { ComputerBoard, PlaceComputerBoats } from "./ComputerGame";
import { ToggleTheShip } from "./DOMStuff";
import { StartGame } from "./PlayGame";
//Initialize the Grid for GameBoard
const PlayerGameBoard = document.querySelector(".PlayerGameBoard");
const ComputerGameBoard = document.querySelector(".ComputerGameBoard");
const PlacingShipGrid = document.querySelector(".PlaceShip");
CreateGrid(PlayerGameBoard, "PlayerSquare");
CreateGrid(ComputerGameBoard, "ComputerSquare");
CreateGrid(PlacingShipGrid, "StartingSquare");

const dialogShip = document.querySelector(".SetUpBoats");
dialogShip.showModal();
export { dialogShip };
ToggleTheShip();
PlaceComputerBoats();
StartGame();
document.querySelector(".play-again").addEventListener("click", () => {
  location.reload();
});
