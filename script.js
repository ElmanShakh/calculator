import { Calculator } from "./scripts/calculator.js";
import { openPopup, closePopup } from "./scripts/popup.js";

const numberBtn = document.querySelectorAll(".calculator__number-button");
const acBtn = document.querySelector(".calculator__AC-button");
const delBtn = document.querySelector(".calculator__DEL-button");
const equalsBtn = document.querySelector(".calculator__equals-btn");
const previousNumber = document.querySelector(".calculator__display-prev");
const currentNumber = document.querySelector(".calculator__display-current");
const operationBtns = document.querySelectorAll(
  ".calculator__operation-button",
);
const histBtn = document.querySelector(".calculator__history-button");
const clearHistBtn = document.querySelector(".popup__clear-button");
const popupCloseBtn = document.querySelector(".popup__close-btn");

const calculator = new Calculator(currentNumber, previousNumber);

histBtn.addEventListener("click", () => {
  calculator.renderHistory();
  openPopup();
});

clearHistBtn.addEventListener("click", () => {
  calculator.deleteHistory();
});

acBtn.addEventListener("click", () => {
  calculator.clear();
  calculator.updateDisplay();
});

delBtn.addEventListener("click", () => {
  calculator.delete();
  calculator.updateDisplay();
});

numberBtn.forEach((numBtn) => {
  numBtn.addEventListener("click", () => {
    calculator.appendNum(numBtn.innerText);
    calculator.updateDisplay();
  });
});

operationBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    calculator.chooseOperation(btn.innerText);
    calculator.updateDisplay();
  });
});

equalsBtn.addEventListener("click", () => {
  calculator.compute();
  calculator.updateDisplay();
});

document.addEventListener("keydown", (evt) => {
  let key = evt.key;
  if (document.querySelector(".popup__is-opened")) {
    if (key === "Escape") closePopup();
    return;
  }
  let regex = /^[0-9.]$/;
  if (regex.test(key)) {
    calculator.appendNum(key);
    calculator.updateDisplay();
  }
  if (key === "+" || key === "-" || key === "*") {
    calculator.chooseOperation(key);
    calculator.updateDisplay();
  }
  if (key === "/") {
    calculator.chooseOperation("÷");
    calculator.updateDisplay();
  }
  if (key === "=" || key === "Enter") {
    evt.preventDefault();
    calculator.compute();
    calculator.updateDisplay();
  }
  if (key === "Backspace") {
    evt.preventDefault();
    calculator.delete();
    calculator.updateDisplay();
  }
  if (key === "Escape" || key === "Delete") {
    evt.preventDefault();
    calculator.clear();
    calculator.updateDisplay();
  }
});

popupCloseBtn.addEventListener("click", () => {
  closePopup();
});
