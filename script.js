const display = document.getElementById("display");

function isMessage() {
  return /[^0-9+\-*/().\s]/.test(display.value);
}

function append(value) {
  if (isMessage()) display.value = "";
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  if (isMessage()) {
    display.value = "";
    return;
  }
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const expr = display.value.trim();
  if (!expr) return;
  try {
    if (!/^[0-9+\-*/().\s]+$/.test(expr)) throw new Error("Invalid");
    const result = Function('"use strict";return (' + expr + ')')();
    if (!Number.isFinite(result)) {
      display.value = "Cannot divide by 0";
      return;
    }
    const rounded = Math.round(result * 1e10) / 1e10;
    display.value = String(rounded);
    const list = document.getElementById("historyList");
    if (list) {
      const li = document.createElement("li");
      li.textContent = expr + " = " + rounded;
      list.prepend(li);
    }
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

function percent() {
  const v = display.value.trim();
  if (/^-?\d+(\.\d+)?$/.test(v)) display.value = String(parseFloat(v) / 100);
}

function toggleSign() {
  const v = display.value.trim();
  if (/^-?\d+(\.\d+)?$/.test(v)) {
    display.value = v.startsWith("-") ? v.slice(1) : "-" + v;
  }
}

const themeBtn = document.getElementById("themeBtn");
function applyTheme(mode) {
  document.body.classList.toggle("light", mode === "light");
  if (themeBtn) themeBtn.textContent = mode === "light" ? "Dark" : "Light";
}
applyTheme(localStorage.getItem("calc-theme") || "dark");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    localStorage.setItem("calc-theme", next);
    applyTheme(next);
  });
}
