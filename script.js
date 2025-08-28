// ===================================================================
// DO NOT MODIFY THE CODE BELOW - Call or reference them in your code as needed
// ===================================================================

function updateDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(parseFloat(value));
}

function setDisplay(value) {
  const display = document.getElementById("display");
  display.value = String(value);
}

function getDisplay(value) {
  const display = document.getElementById("display");
  display.value = value;
}

//Set up display to show zero when starting
updateDisplay(0);

// ===================================================================
// DO NOT MODIFY THE CODE Above - Call or reference them in your code as needed
// ===================================================================


/* @param {string} input - The input value from button clicks
 */

let firstOperand = null;
let operator = null;
let waitingForSecondNumber = false;
let displayValue = "0";
let expressionDisplay = "";

function handleInput(input) {
  console.log(`Button clicked: ${input}`);
 
  if (!isNaN(input)) {
    handleNumber(input);
  } else if (["+", "-", "*", "/"].includes(input)) {
    handleOperator(input);
  } else if (input === ".") {
    handleDecimal();
  } else if (input === "=") {
    executeOperation();
  } else if (input === "C") {
    resetCalculator();
  } else {
    console.warn(`Unknown input received: ${input}`);
  }
  // Then call the appropriate helper function

  setDisplay(expressionDisplay);
}


function add(first, second) {
  console.log(`Adding ${first} + ${second}`);
  return first + second;
}
function subtract(first, second) {
  console.log(`Subtracting ${first} - ${second}`);
  return first - second;
}
function multiply(first, second) {
  console.log(`Multiplying ${first} * ${second}`);
  return first * second;
}
function divide(first, second) {
  if (second === 0) {
    console.error("Division by zero attempted");
    return "Error";
  }
  console.log(`Dividing ${first} / ${second}`);
  return first / second;
}

const performCalculation = {
  "+": add,
  "-": subtract,
  "*": multiply,
  "/": divide,
};


/**
 * Handles number input (0-9)
 * @param {string} number - The number that was clicked
 */
function handleNumber(number) {

  // This function should update the displayValue
  if (displayValue === "0" || waitingForSecondNumber) {
    displayValue = number;
    waitingForSecondNumber = false;
  } else {
    displayValue += number;
    }
    expressionDisplay += number;
  console.log(`Number input: ${number}`);
    // Consider: Are we starting fresh? Continuing a number?
    setDisplay(expressionDisplay);
}

/**
 * Handles decimal point input
 */
function handleDecimal() {
  if (waitingForSecondNumber) {
    displayValue = "0.";
    waitingForSecondNumber = false;
    return;
  }

  
  if (!displayValue.includes(".")) {
    displayValue += ".";
    console.log("Decimal point added");
  }
}

/**
 * Handles operator input (+, -, *, /)
 * @param {string} nextOperator - The operator that was clicked
 */
function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);
    
  if (operator && waitingForSecondNumber) {
      operator = nextOperator;
      expressionDisplay = `${firstOperand} ${operator} `;
      setDisplay(expressionDisplay);
    console.log(`Operator changed to: ${nextOperator}`);
    return;
  }
  if (firstOperand == null && !isNaN(inputValue)) {
    firstOperand = inputValue;
  } else if (operator) {
    const result = performCalculation[operator](firstOperand, inputValue);
    if (result === "Error") {
      setDisplay(result);
      resetCalculator();
      return;
    } else {
      displayValue = String(result);
      firstOperand = result;
    }
  }
  waitingForSecondNumber = true;
    operator = nextOperator;
    expressionDisplay = `${firstOperand} ${operator} `;
    setDisplay(expressionDisplay);
  console.log(`Operator input: ${nextOperator}`);
}

/**
 * Executes the calculation when = is pressed
 */
function executeOperation() {
 
  const inputValue = parseFloat(displayValue);
  if (operator && !waitingForSecondNumber) {
      const result = performCalculation[operator](firstOperand, inputValue);
      expressionDisplay = `${firstOperand} ${operator} ${inputValue} = ${result}`;
    if (result === "Error") {
      setDisplay(result);
      resetCalculator();
      return;
    } else {
      displayValue = String(result);
      firstOperand = result;
    }
    operator = null;
    waitingForSecondNumber = false;
  }
  console.log("Calculation executed");

  // Handle the result and any errors
}

/**
 * Resets the calculator (C button)
 */
function resetCalculator() {
  // Your code here
    displayValue = "0";
    expressionDisplay = "";
    setDisplay(displayValue);
  firstOperand = null;
  operator = null;
  waitingForSecondNumber = false;
  console.log("Calculator reset");
  // Reset all state variables and display
}
