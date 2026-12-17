export { Calculator };

const list = document.querySelector(".list");
const calculatorHistoryTemplate = document.querySelector(
  "#calculator__history",
);

class Calculator {
  static errorMessage = "Cannot divide by zero";
  constructor(currentNumberElement, previousNumberElement) {
    this.currentNumberElement = currentNumberElement;
    this.previousNumberElement = previousNumberElement;
    this.history = this.getData();
    this.clear();
  }

  clear() {
    this.currentNumber = "";
    this.previousNumber = "";
    this.operatorSymbol = undefined;
  }

  resetIfError() {
    if (this.currentNumber === Calculator.errorMessage) {
      this.clear();
    }
  }

  saveData(data) {
    localStorage.setItem("calculatorHistory", JSON.stringify(data));
  }

  getData() {
    try {
      const calculatorData = localStorage.getItem("calculatorHistory");
      return calculatorData ? JSON.parse(calculatorData) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  }

  renderHistory() {
    list.textContent = "";
    if (this.history.length === 0) {
      list.textContent = "No history yet";
    }
    this.history.forEach((data) => {
      const historyElement = calculatorHistoryTemplate.content.cloneNode(true);
      const historyTextArea = historyElement.querySelector(
        ".calculator__history-item-textArea",
      );
      historyTextArea.textContent = data;
      list.prepend(historyElement);
    });
  }

  deleteHistory() {
    this.history = [];
    this.saveData(this.history);
    this.renderHistory();
  }

  formatNumber(num) {
    if (num === "-") return num;
    if (typeof num === "string" && num === Calculator.errorMessage) {
      return num;
    }
    let result;
    let stringNum = num.toString();
    if (stringNum.includes("e")) return stringNum;
    let integerPart = parseFloat(stringNum.split(".")[0]);
    let decimalPart = stringNum.split(".")[1];
    if (isNaN(integerPart)) {
      result = "";
    } else {
      result = integerPart.toLocaleString("en", { maximumFractionDigits: 0 });
    }
    if (decimalPart != null) {
      return `${result}.${decimalPart}`;
    } else {
      return result;
    }
  }

  delete() {
    this.resetIfError();
    this.currentNumber = this.currentNumber.slice(0, -1);
  }

  appendNum(num) {
    this.resetIfError();
    if (num === "." && this.currentNumber.includes(".")) return;
    const maxLength = 15;
    let resultNumber = this.currentNumber.toString() + num.toString();
    let digitsOnly = resultNumber.replace(/\./g, "");
    if (digitsOnly.length > maxLength) return;
    this.currentNumber = resultNumber;
  }

  chooseOperation(operator) {
    this.resetIfError();
    if (
      operator === "-" &&
      this.currentNumber === "" &&
      this.previousNumber === ""
    ) {
      this.currentNumber = "-";
      return;
    }

    if (this.currentNumber === "-") return;

    if (this.currentNumber === "") {
      if (this.previousNumber !== "") {
        this.operatorSymbol = operator;
      }
      return;
    }

    if (this.previousNumber !== "") {
      this.compute();
    }

    if (this.currentNumber === Calculator.errorMessage) return;

    this.operatorSymbol = operator;
    this.previousNumber = this.currentNumber;
    this.currentNumber = "";
  }

  compute() {
    let result;
    let previous = parseFloat(this.previousNumber);
    let current = parseFloat(this.currentNumber);
    if (isNaN(previous) || isNaN(current)) return;
    switch (this.operatorSymbol) {
      case "+":
        result = previous + current;
        break;
      case "-":
        result = previous - current;
        break;
      case "*":
        result = previous * current;
        break;
      case "÷":
        if (current === 0) {
          this.currentNumber = Calculator.errorMessage;
          this.previousNumber = "";
          this.operatorSymbol = undefined;
          return;
        } else {
          result = previous / current;
        }
        break;
      default:
        return;
    }

    result = Number(result.toPrecision(15));

    let historyItem = `${previous} ${this.operatorSymbol} ${current} = ${result}`;
    this.history.push(historyItem);
    this.saveData(this.history);

    this.currentNumber = result.toString();
    this.previousNumber = "";
    this.operatorSymbol = undefined;
  }

  updateDisplay() {
    this.currentNumberElement.innerText = this.formatNumber(this.currentNumber);
    if (this.operatorSymbol != null) {
      this.previousNumberElement.innerText = `${this.formatNumber(this.previousNumber)} ${this.operatorSymbol}`;
    } else {
      this.previousNumberElement.innerText = this.previousNumber;
    }
  }
}