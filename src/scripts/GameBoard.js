//Let's Create 10*10Grid for BattleShip
function CreateGrid(ParentElement, _class) {
  for (let i = 0; i < 10; i++) {
    for (let j = 0; j < 10; j++) {
      const children = document.createElement("div");
      children.setAttribute("col", i);
      children.setAttribute("row", j);
      GiveClassName(children, _class);
      ParentElement.appendChild(children);
    }
  }
}
function GiveClassName(_element, _class) {
  _element.className = _class;
}
export { CreateGrid };