
// =====================================
// 1. CALCULATOR STATE
// =====================================

let firstNumber = null;
let secondNumber = null;
let operator = null;

let waitingForSecondNumber = false;
let lastOperator = null;
let lastOperand = null;
let hasError = false;


// =====================================
// 2. DOM ELEMENTS
// =====================================

const display = document.querySelector("#result");

const numberButtons = document.querySelectorAll("[data-number]");
const operatorButtons = document.querySelectorAll("[data-operator]");

const allClear = document.querySelector("#clear");
const backspace = document.querySelector("#backspace");
const calculate = document.querySelector("#calculate");


// =====================================
// 3. RESET CALCULATOR
// =====================================

function resetCalculator() {

    firstNumber = null;
    secondNumber = null;
    operator = null;

    waitingForSecondNumber = false;

    lastOperator = null;
    lastOperand = null;

    hasError = false;

    display.textContent = "0";
}


// =====================================
// 4. CALCULATION FUNCTION
// =====================================

function performCalculation(num1, operator, num2) {

    switch (operator) {

        case "+":
            return num1 + num2;

        case "-":
            return num1 - num2;

        case "*":
            return num1 * num2;

        case "/":
            return num2 === 0
                ? null
                : num1 / num2;

        case "%":
            return (num1 * num2) / 100;

        default:
            return null;
    }
}


// =====================================
// 5. DISPLAY RESULT
// =====================================

function showResult(result) {

    if (result === null || !Number.isFinite(result)) {

        display.textContent = "Cannot calculate";
        hasError = true;

        return false;
    }

    // Avoid floating-point display errors
    result = Number(result.toPrecision(12));

    display.textContent = String(result);

    return true;
}


// =====================================
// 6. NUMBER BUTTONS
// =====================================

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (hasError) {
            resetCalculator();
        }

        const value = button.dataset.number;
        const currentValue = display.textContent;

        // Prevent multiple decimal points
        if (value === "." && currentValue.includes(".")) {
            return;
        }

        // Start entering second number
        if (waitingForSecondNumber) {

            display.textContent =
                value === "." ? "0." : value;

            waitingForSecondNumber = false;

            return;
        }

        // Replace initial zero
        if (currentValue === "0" && value !== ".") {

            display.textContent = value;

        } else {

            display.textContent += value;

        }

    });

});


// =====================================
// 7. OPERATOR BUTTONS
// =====================================

operatorButtons.forEach(button => {

    button.addEventListener("click", () => {

        if (hasError) {
            resetCalculator();
            return;
        }

        const nextOperator = button.dataset.operator;

        // Change operator if second number
        // has not been entered yet
        if (waitingForSecondNumber && operator !== null) {

            operator = nextOperator;
            return;
        }

        // Calculate previous operation
        if (operator !== null) {

            secondNumber = Number(display.textContent);

            const result = performCalculation(
                firstNumber,
                operator,
                secondNumber
            );

            if (!showResult(result)) {
                return;
            }

            firstNumber = result;

        } else {

            firstNumber = Number(display.textContent);

        }

        operator = nextOperator;

        waitingForSecondNumber = true;

        lastOperator = null;
        lastOperand = null;

    });

});


// =====================================
// 8. EQUAL BUTTON
// =====================================

calculate.addEventListener("click", () => {

    if (hasError) {
        return;
    }

    // Repeated equals functionality
    if (operator === null && lastOperator !== null) {

        firstNumber = Number(display.textContent);

        const result = performCalculation(
            firstNumber,
            lastOperator,
            lastOperand
        );

        if (showResult(result)) {
            firstNumber = result;
        }

        return;
    }

    if (
        firstNumber === null ||
        operator === null ||
        waitingForSecondNumber
    ) {
        return;
    }

    secondNumber = Number(display.textContent);

    const currentOperator = operator;

    const result = performCalculation(
        firstNumber,
        currentOperator,
        secondNumber
    );

    if (!showResult(result)) {
        return;
    }

    // Store operation for repeated equals
    lastOperator = currentOperator;
    lastOperand = secondNumber;

    firstNumber = result;
    secondNumber = null;
    operator = null;

    waitingForSecondNumber = true;

});


// =====================================
// 9. BACKSPACE
// =====================================

backspace.addEventListener("click", () => {

    if (hasError) {
        resetCalculator();
        return;
    }

    if (waitingForSecondNumber) {
        return;
    }

    const currentValue = display.textContent;

    if (currentValue.length <= 1) {

        display.textContent = "0";

    } else {

        display.textContent = currentValue.slice(0, -1);

    }

});


// =====================================
// 10. ALL CLEAR
// =====================================

allClear.addEventListener("click", () => {

    resetCalculator();

});
