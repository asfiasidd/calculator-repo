class Calculator {
  constructor(previousOperandTextElement, currentOperandTextElement) {
    this.previousOperandTextElement = previousOperandTextElement;
    this.currentOperandTextElement = currentOperandTextElement;
    this.clear();
  }

  clear() {
    this.currentOperand = "0";
    this.previousOperand = "";
    this.operation = undefined;
  }

  delete() {
    if (
      this.currentOperand === "Error" ||
      this.currentOperand === "Infinity" ||
      this.currentOperand === "NaN"
    ) {
      this.currentOperand = "0";
      return;
    }
    if (this.currentOperand.length > 1) {
      this.currentOperand = this.currentOperand.toString().slice(0, -1);
    } else {
      this.currentOperand = "0";
    }
  }

  appendNumber(number) {
    if (
      this.currentOperand === "Error" ||
      this.currentOperand === "Infinity" ||
      this.currentOperand === "NaN"
    ) {
      this.currentOperand = "0";
    }
    if (number === "." && this.currentOperand.includes(".")) return;

    if (this.currentOperand === "0" && number !== ".") {
      this.currentOperand = number.toString();
    } else {
      this.currentOperand = this.currentOperand.toString() + number.toString();
    }
  }

  chooseOperation(operation) {
    if (this.currentOperand === "0" && this.previousOperand === "") return;

    if (this.previousOperand !== "") {
      this.compute();
    }

    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = "0";
  }

  compute() {
    let computation;
    const prev = parseFloat(this.previousOperand);
    const current = parseFloat(this.currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (this.operation) {
      case "+":
        computation = prev + current;
        break;
      case "−":
        computation = prev - current;
        break;
      case "×":
        computation = prev * current;
        break;
      case "÷":
        if (current === 0) {
          computation = "Error";
        } else {
          computation = prev / current;
        }
        break;
      default:
        return;
    }

    if (typeof computation === "number") {
      computation = parseFloat(computation.toFixed(10));
    }

    this.currentOperand = computation.toString();
    this.operation = undefined;
    this.previousOperand = "";
  }

  getDisplayNumber(number) {
    const stringNumber = number.toString();
    const integerDigits = parseFloat(stringNumber.split(".")[0]);
    const decimalDigits = stringNumber.split(".")[1];
    let integerDisplay;

    if (isNaN(integerDigits)) {
      integerDisplay = "";
    } else {
      integerDisplay = integerDigits.toLocaleString("en", {
        maximumFractionDigits: 0,
      });
    }

    if (decimalDigits != null) {
      return `${integerDisplay}.${decimalDigits}`;
    } else {
      return integerDisplay;
    }
  }

  updateDisplay() {
    if (this.currentOperand === "Error") {
      this.currentOperandTextElement.innerText = "Error";
    } else {
      this.currentOperandTextElement.innerText = this.getDisplayNumber(
        this.currentOperand
      );
    }

    if (this.operation != null) {
      this.previousOperandTextElement.innerText = `${this.getDisplayNumber(
        this.previousOperand
      )} ${this.operation}`;
    } else {
      this.previousOperandTextElement.innerText = "";
    }
  }
}

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const equalsButton = document.querySelector("[data-equals]");
const deleteButton = document.querySelector("[data-delete]");
const allClearButton = document.querySelector("[data-all-clear]");
const previousOperandTextElement = document.querySelector(
  "[data-previous-operand]"
);
const currentOperandTextElement = document.querySelector(
  "[data-current-operand]"
);
const allButtons = document.querySelectorAll(".btn");

const calculator = new Calculator(
  previousOperandTextElement,
  currentOperandTextElement
);

numberButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.appendNumber(button.innerText);
    calculator.updateDisplay();
  });
});

operationButtons.forEach((button) => {
  button.addEventListener("click", () => {
    calculator.chooseOperation(button.innerText);
    calculator.updateDisplay();
  });
});

equalsButton.addEventListener("click", (button) => {
  calculator.compute();
  calculator.updateDisplay();
});

allClearButton.addEventListener("click", (button) => {
  calculator.clear();
  calculator.updateDisplay();
});

deleteButton.addEventListener("click", (button) => {
  calculator.delete();
  calculator.updateDisplay();
});

const keyMap = {
  0: "0",
  1: "1",
  2: "2",
  3: "3",
  4: "4",
  5: "5",
  6: "6",
  7: "7",
  8: "8",
  9: "9",
  ".": ".",
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
  Enter: "=",
  "=": "=",
  Backspace: "DEL",
  Delete: "AC",
  c: "AC",
  C: "AC",
};

const operationMap = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷",
};

function findButtonByValue(value, type) {
  let selector;
  if (type === "number") {
    selector = `[data-number]:not([data-equals])`;
  } else if (type === "operation") {
    selector = `[data-operation]`;
  } else if (value === "=" || value === "Enter") {
    return equalsButton;
  } else if (value === "DEL" || value === "Backspace") {
    return deleteButton;
  } else if (
    value === "AC" ||
    value === "Delete" ||
    value === "c" ||
    value === "C"
  ) {
    return allClearButton;
  }

  if (selector) {
    const elements = document.querySelectorAll(selector);
    for (let i = 0; i < elements.length; i++) {
      if (elements[i].innerText.trim() === value) {
        return elements[i];
      }
    }
  }
  return null;
}

function activateButtonVisual(button) {
  if (!button) return;
  button.classList.add("active-key");
  setTimeout(() => {
    button.classList.remove("active-key");
  }, 150);
}

window.addEventListener("keydown", (e) => {
  const key = e.key;

  if (keyMap.hasOwnProperty(key)) {
    e.preventDefault();
    const calcAction = keyMap[key];

    let buttonToPress = null;

    if (/[0-9]|\./.test(calcAction)) {
      calculator.appendNumber(calcAction);
      buttonToPress = findButtonByValue(calcAction, "number");
    } else if (operationMap.hasOwnProperty(key)) {
      calculator.chooseOperation(calcAction);
      buttonToPress = findButtonByValue(calcAction, "operation");
    } else if (key === "Enter" || key === "=") {
      calculator.compute();
      buttonToPress = equalsButton;
    } else if (key === "Backspace") {
      calculator.delete();
      buttonToPress = deleteButton;
    } else if (key === "Delete" || key === "c" || key === "C") {
      calculator.clear();
      buttonToPress = allClearButton;
    }

    activateButtonVisual(buttonToPress);
    calculator.updateDisplay();
  }
});

window.onload = () => {
  calculator.updateDisplay();
};
