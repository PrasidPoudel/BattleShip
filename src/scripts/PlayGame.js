import { ComputerBoard, GetRandomCoordinate } from "./ComputerGame";
import { ShipPlacement, GetPosition } from "./DOMStuff";
let VisitedEdge = {};
let PlayerY = 0,
  PlayerX = 0;
let counterComputerBoats = 0,
  counterPlayerBoats = 0;
function AttackPlayerBoard([y, x]) {
  const Square = document.querySelector(
    `.PlayerSquare[row="${x}"][col="${y}"]`
  );
  if (ShipPlacement.board[y][x] != 0 && ShipPlacement.board[y][x]) {
    Square.style.backgroundColor = `rgb(255, 133, 133)`;
  } else {
    Square.style.backgroundColor = `rgb(133, 255, 179)`;
  }
}
function AttackComputerBoard([y, x]) {
  const Square = document.querySelector(
    `.ComputerSquare[row="${x}"][col="${y}"]`
  );
  if (ComputerBoard.board[y][x] != 0 && ComputerBoard.board[y][x]) {
    Square.style.backgroundColor = `rgb(255, 133, 133)`;
  } else {
    Square.style.backgroundColor = `rgb(133, 255, 179)`;
  }
}
function StartGame() {
  const ComputerBoxes = document.querySelectorAll(".ComputerSquare");
  ComputerBoxes.forEach((element) => {
    element.addEventListener(
      "click",
      () => {
        let [ComputerY, ComputerX] = GetPosition(element);
        ComputerBoard.receiveAttack([ComputerY, ComputerX]);
        AttackComputerBoard([ComputerY, ComputerX]);
        if (ComputerBoard.board[ComputerY][ComputerX]) {
          if (ComputerBoard.board[ComputerY][ComputerX].isSunken() == true) {
            counterComputerBoats++;
          }
        }
        if (counterComputerBoats === 5) GetWinner("You");
        do {
          [PlayerY, PlayerX] = GetRandomCoordinate(10, 10);
        } while (VisitedEdge[`${[PlayerY, PlayerX]}`] == true);
        VisitedEdge[`${[PlayerY, PlayerX]}`] = true;
        console.log(VisitedEdge);
        console.log([PlayerY, PlayerX]);
        ShipPlacement.receiveAttack([PlayerY, PlayerX]);
        AttackPlayerBoard([PlayerY, PlayerX]);
        if (ShipPlacement.board[PlayerY][PlayerX]) {
          if (ShipPlacement.board[PlayerY][PlayerX].isSunken() == true) {
            counterPlayerBoats++;
          }
        }
        if (counterPlayerBoats === 5) GetWinner("Computer");
        NumberBoatSunken(counterPlayerBoats, counterComputerBoats);
      },
      { once: true }
    );
  });
}
function NumberBoatSunken(c1, c2) {
  document.querySelector(".numP").textContent = c1;
  document.querySelector(".numC").textContent = c2;
}
function GetWinner(winner) {
  const dialog = document.querySelector(".GameOver");
  document.querySelector(".winner").textContent = `${winner} Won`;
  dialog.showModal();
}

export { StartGame };
