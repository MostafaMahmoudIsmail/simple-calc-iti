$(document).ready(function () {
  let firstNumber = "";
  let secondNumber = "";
  let operator = "";
  let needsSecondNumber = false;
  let result = false;

  function updateDisplay(value) {
    $("#display").text(value);
  }

  function inputNumber(digit) {
    if (result) {
      firstNumber = digit;
      secondNumber = "";
      operator = "";
      needsSecondNumber = false;
      result = false;
      updateDisplay(firstNumber);
      return;
    }

    if (!needsSecondNumber) {
      firstNumber += digit;
      updateDisplay(firstNumber);
    } else {
      secondNumber += digit;
      updateDisplay(secondNumber);
    }
  }

  function inputOperator(op) {
    if (firstNumber !== "") {
      operator = op;
      needsSecondNumber = true;
      result = false;
    }
  }

  function calculate() {
    const num1 = parseInt(firstNumber);
    const num2 = parseInt(secondNumber);
    let result;

    switch (operator) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num2 !== 0 ? Math.floor(num1 / num2) : "0";
        break;
      default:
        result = num1;
    }

    updateDisplay(result);

    firstNumber = result.toString();
    secondNumber = "";
    operator = "";
    needsSecondNumber = false;
    result = true;
  }

  function clearCalculator() {
    firstNumber = "";
    secondNumber = "";
    operator = "";
    needsSecondNumber = false;
    result = false;
    updateDisplay(0);
  }

  $(".btn").click(function () {
    const action = $(this).data("action");
    const value = $(this).data("value");

    switch (action) {
      case "number":
        inputNumber(value);
        break;
      case "operator":
        inputOperator(value);
        break;
      case "equals":
        if (operator && secondNumber !== "") {
          calculate();
        }
        break;
      case "clear":
        clearCalculator();
        break;
    }
  });

  updateDisplay(0);
});
