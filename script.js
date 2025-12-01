const gridDiv = document.getElementById("grid");
const clearButton = document.getElementById("clear");

const rows = 16;
const cols = 16;

for (let r = 0; r < rows; r++) {
  for (let c = 0; c < cols; c++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.addEventListener("click", () => {
      cell.classList.toggle("filled");
    });
    gridDiv.appendChild(cell);
  }
}

clearButton.addEventListener("click", () => {
  document.querySelectorAll(".cell").forEach(cell => {
    cell.classList.remove("filled");
  });
});
