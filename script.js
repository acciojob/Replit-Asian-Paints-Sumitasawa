const blockInput = document.getElementById("block_id");
const colorInput = document.getElementById("colour_id");
const changeBtn = document.getElementById("change_button");
const resetBtn = document.getElementById("Reset");
const gridItems = document.querySelectorAll(".grid-item");
function resetColors() {
  gridItems.forEach(item => {
    item.style.backgroundColor = "transparent";
  });
}
changeBtn.addEventListener("click", () => {
  const blockId = blockInput.value;
  const color = colorInput.value;
  resetColors();

  const targetBlock = document.getElementById(blockId);
  if (targetBlock) {
    targetBlock.style.backgroundColor = color;
  }
});

resetBtn.addEventListener("click", resetColors);
