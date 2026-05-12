/* Console Challenge Solution: Basic Calculator
   Copy and paste this entire block into your browser console.
*/

// 1. Defining individual operation functions
function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    // Check for division by zero!
    if (num2 === 0) {
        return "Error: Cannot divide by zero.";
    }
    return num1 / num2;
}

// 2. Creating a master function that uses logic (if/else or switch)
function calculate(n1, operator, n2) {
    let result;
    
    // Ensure inputs are numbers
    n1 = parseFloat(n1);
    n2 = parseFloat(n2);

    if (isNaN(n1) || isNaN(n2)) {
        return "Error: Please provide valid numbers.";
    }

    // Logic to choose the right function based on the operator string
    switch (operator) {
        case '+':
            result = add(n1, n2);
            break;
        case '-':
            result = subtract(n1, n2);
            break;
        case '*':
            result = multiply(n1, n2);
            break;
        case '/':
            result = divide(n1, n2);
            break;
        default:
            result = "Error: Invalid operator. Use '+', '-', '*', or '/'.";
    }

    // Log the visual equation to the console
    console.log(`${n1} ${operator} ${n2} = ${result}`);
    return result; // Also return the value
}

// 3. Clear the console and show introductory message
console.clear();
console.log("%c--- JS Console Calculator Loaded ---", "color: blue; font-weight: bold; font-size: 1.2rem;");
console.log("Use the calculate function at the prompt below.");
console.log("Syntax: calculate(number1, 'operator', number2)");
console.log("Examples:\n calculate(10, '+', 5)\n calculate(20, '*', 4)\n calculate(10, '/', 0)");