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
