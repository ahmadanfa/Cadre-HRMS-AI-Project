// 1. Create variables
let name = "Ahmad anfs";
const age = 20;


console.log("Name:", name);
console.log("Type of name:", typeof name);

console.log("Age:", age);
console.log("Type of age:", typeof age);


let userName = prompt("What is your name?");
alert("Hello, " + userName + "! Welcome.");


let num1 = Number(prompt("Enter first number:"));
let num2 = Number(prompt("Enter second number:"));

console.log("Sum:", num1 + num2);
console.log("Difference:", num1 - num2);
console.log("Product:", num1 * num2);
console.log("Division:", num1 / num2);


let number = Number(prompt("Enter a number to check Even or Odd:"));

let result = number % 2 === 0 ? "Even" : "Odd";

alert("The number is " + result);
console.log("The number is " + result);


let choice = confirm("Do you want to continue?");

if (choice) {
    alert("You clicked OK!");
} else {
    alert("You clicked Cancel!");
}

console.log("Program completed successfully!");