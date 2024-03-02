const display = document.getElementById("display");

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = String(Function('"use strict";return (' + display.value + ')')());
  } catch {
    display.value = "Error";
  }
}

document.addEventListener("keydown", (e) => {
  if ("0123456789+-*/.".includes(e.key)) append(e.key);
  else if (e.key === "Enter") { e.preventDefault(); calculate(); }
  else if (e.key === "Backspace") deleteLast();
  else if (e.key === "Escape") clearDisplay();
});
