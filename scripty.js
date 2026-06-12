console.log("hello world!");

function add7(num) {
  return Number(num) + 7;
}

function multiply(num1, num2) {
  return num1 * num2;
}

function capitalize(str) {
  return str.at(0).toUpperCase() + str.slice(1).toLowerCase();
}

function lastLetter(str) {
  return str.at(-1);
}

let num1 = prompt("Enter a number: ");
let num2 = prompt("Enter another number");
let string = prompt("Enter a string: ");
