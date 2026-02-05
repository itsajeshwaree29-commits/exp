// Input values
let num1 = 10;
let num2 = 5;
let operator = "+"; // Change to +, -, *, /

// Switch case for arithmetic operations
switch (operator) {
  case "+":
    console.log("Addition:", num1 + num2);
    break;

  case "-":
    console.log("Subtraction:", num1 - num2);
    break;

  case "*":
    console.log("Multiplication:", num1 * num2);
    break;

  case "/":
    if (num2 !== 0) {
      console.log("Division:", num1 / num2);
    } else {
      console.log("Error: Division by zero");
    }
    break;

  default:
    console.log("Invalid operator");
}
