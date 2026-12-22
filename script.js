const display = document.getElementById("display");

let displayValue = "0";
let firstOperand = null;
let operator = null;
let waitingForSecondOperand = false;

function updateDisplay() {
    display.textContent = displayValue;
}

function inputNumber(number) {
    if (waitingForSecondOperand) {
        displayValue = number;
        waitingForSecondOperand = false;
    } else {
        displayValue = displayValue === "0"
            ? number
            : displayValue + number;
    }

    updateDisplay();
}

function inputDecimal() {
    if (waitingForSecondOperand) {
        displayValue = "0.";
        waitingForSecondOperand = false;
    } else if (!displayValue.includes(".")) {
        displayValue += ".";
    }

    updateDisplay();
}

function calculate(first, second, op) {
    switch (op) {
        case "+":
            return first + second;
        case "-":
            return first - second;
        case "*":
            return first * second;
        case "/":
            return second === 0 ? null : first / second;
        default:
            return second;
    }
}

function formatResult(number) {
    return String(Number(number.toPrecision(12)));
}

function chooseOperator(nextOperator) {
    const inputValue = Number(displayValue);

    if (operator && !waitingForSecondOperand) {
        const result = calculate(
            firstOperand,
            inputValue,
            operator
        );

        if (result === null) {
            displayValue = "Cannot divide by 0";
            firstOperand = null;
            operator = null;
            waitingForSecondOperand = true;
            updateDisplay();
            return;
        }

        displayValue = formatResult(result);
        firstOperand = result;
    } else {
        firstOperand = inputValue;
    }

    operator = nextOperator;
    waitingForSecondOperand = true;
    updateDisplay();
}

function handleEquals() {
    if (operator === null || waitingForSecondOperand) {
        return;
    }

    const secondOperand = Number(displayValue);

    const result = calculate(
        firstOperand,
        secondOperand,
        operator
    );

    if (result === null) {
        displayValue = "Cannot divide by 0";
        firstOperand = null;
        operator = null;
        waitingForSecondOperand = true;
    } else {
        displayValue = formatResult(result);
        firstOperand = result;
        operator = null;
        waitingForSecondOperand = true;
    }

    updateDisplay();
}

function clearCalculator() {
    displayValue = "0";
    firstOperand = null;
    operator = null;
    waitingForSecondOperand = false;
    updateDisplay();
}

function deleteNumber() {
    if (waitingForSecondOperand) return;

    displayValue = displayValue.length > 1
        ? displayValue.slice(0, -1)
        : "0";

    if (displayValue === "-") displayValue = "0";

    updateDisplay();
}

function percentage() {
    displayValue = formatResult(Number(displayValue) / 100);
    updateDisplay();
}

function changeSign() {
    if (displayValue === "0") return;

    displayValue = displayValue.startsWith("-")
        ? displayValue.slice(1)
        : "-" + displayValue;

    updateDisplay();
}

// Button click handling
document.querySelector(".buttons").addEventListener("click", (event) => {
    const button = event.target.closest("button");

    if (!button) return;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
        return;
    }

    const action = button.dataset.action;

    switch (action) {
        case "decimal":
            inputDecimal();
            break;

        case "operator":
            chooseOperator(button.dataset.value);
            break;

        case "equals":
            handleEquals();
            break;

        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "percent":
            percentage();
            break;

        case "sign":
            changeSign();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
    } else if (key === ".") {
        inputDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        handleEquals();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        percentage();
    }
});

updateDisplay();