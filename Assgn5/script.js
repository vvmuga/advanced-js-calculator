const previousDisplay = document.getElementById("previous");
const currentDisplay = document.getElementById("current");
const buttons = document.querySelectorAll("button");

let current = "";
let previous = "";
let operator = null;

// Format numbers with commas
function formatNumber(num) {
  if (num === "" || isNaN(num)) return "";
  return parseFloat(num).toLocaleString("en");
}

// Update display
function updateDisplay() {
  currentDisplay.textContent = formatNumber(current);
  previousDisplay.textContent = previous ? `${formatNumber(previous)} ${operator || ""}` : "";
}

// Clear
function clearAll() {
  current = "";
  previous = "";
  operator = null;
  updateDisplay();
}

// Delete (backspace)
function deleteLast() {
  current = current.toString().slice(0, -1);
  updateDisplay();
}

// Choose operator
function chooseOperator(op) {
  if (current === "") return;
  if (previous !== "") compute();
  operator = op;
  previous = current;
  current = "";
  updateDisplay();
}

// Compute
function compute() {
  let prev = parseFloat(previous);
  let curr = parseFloat(current);
  if (isNaN(prev) || isNaN(curr)) return;

  let result;
  switch (operator) {
    case "+": result = prev + curr; break;
    case "−": result = prev - curr; break;
    case "×": result = prev * curr; break;
    case "÷":
      if (curr === 0) {
        alert("Error: Division by zero");
        clearAll();
        return;
      }
      result = prev / curr;
      break;
    default: return;
  }

  current = result.toString();
  operator = null;
  previous = "";
  updateDisplay();
}

// Handle input
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.dataset.action === "clear") return clearAll();
    if (button.dataset.action === "backspace") return deleteLast();
    if (button.dataset.action === "add") return chooseOperator("+");
    if (button.dataset.action === "subtract") return chooseOperator("−");
    if (button.dataset.action === "multiply") return chooseOperator("×");
    if (button.dataset.action === "divide") return chooseOperator("÷");
    if (button.dataset.action === "equals") return compute();

    if (value === ".") {
      if (current.includes(".")) return; // prevent multiple decimals
      current += value;
    } else {
      current += value;
    }

    updateDisplay();
  });
});

// Keyboard support
document.addEventListener("keydown", e => {
  if (e.key >= 0 && e.key <= 9) {
    current += e.key;
  } else if (e.key === ".") {
    if (!current.includes(".")) current += ".";
  } else if (e.key === "+") {
    chooseOperator("+");
  } else if (e.key === "-") {
    chooseOperator("−");
  } else if (e.key === "*") {
    chooseOperator("×");
  } else if (e.key === "/") {
    chooseOperator("÷");
  } else if (e.key === "Enter") {
    compute();
  } else if (e.key === "Backspace") {
    deleteLast();
  } else if (e.key === "Escape") {
    clearAll();
  }
  updateDisplay();
});
