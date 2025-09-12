import { Ship } from "./classes";

let PlayerShips = [];
let ComputerShips = [];
let Carrier = new Ship(5, 0, false);
let BattleShip = new Ship(4, 0, false);
let Cruiser = new Ship(3, 0, false);
let Submarine = new Ship(3, 0, false);
let Destroyer = new Ship(2, 0, false);

//Populating Ships Collection for Both Player and Computer

PlayerShips.push(Carrier, BattleShip, Cruiser, Submarine, Destroyer);

ComputerShips.push(
  new Ship(5, 0, false),
  new Ship(4, 0, false),
  new Ship(3, 0, false),
  new Ship(3, 0, false),
  new Ship(2, 0, false)
);
export { PlayerShips, ComputerShips };
