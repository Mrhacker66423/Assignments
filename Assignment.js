// Student: Muhammad Aayan Hussain
// Course: CIT
// Student id: 346058
// Reg Mobile No: 0314-2162625

// Q1. Alert
// Write a JavaScript program that displays "Welcome to JavaScript" using the alert() function.

alert("Welcome to JavaScript");

// Q2. Alert with Variable
// Create a variable called studentName, store your name in it, and display your name using alert().

let studentName = "Muhammad Aayan Hussain";
alert(studentName);

// Q3. var
// Create two variables, firstName and lastName, using the var keyword. Store your first and last name and display both in the console.

var firstName = "Muhammad";
var lastName = "Aayan Hussain";
console.log(firstName + " " + lastName);
console.log(firstName);
console.log(lastName);

// Q4. let
// Create a variable called age using let. First assign it the value 15, then change it to 16. Display the updated value in the console.

let age = 15;
age = 16;
console.log(age);

// Q5. const
// Create a variable called country using const. Store your country name in it and display it using console.log().

const country = 'Pakistan';
console.log(country);

// Q6. Prompt
// Write a program that asks the user to enter their name using prompt(). Display a welcome message using alert().

let userName = prompt("Your Name");
alert('welcome ' + userName);

// Q7. Prompt with Numbers
// Ask the user to enter two numbers using prompt(). Calculate their sum and display the result in the console.

let num1 = Number(prompt("Enter First Number"));
let num2 = Number(prompt("Enter Second Number"));
let sum = num1 + num2;
console.log(sum);

// Q8. Arithmetic Operators
// Create two variables, a = 20 and b = 10. Perform the following operations and display their results using console.log():
// 1. Addition
// 2. Subtraction
// 3. Multiplication
// 4. Division

let a = 20;
let b = 10;
console.log("Addition", a + b);
console.log("Subtraction", a - b);
console.log("Multiplication", a * b);
console.log("Division", a / b);

// Q9. Modulus Operator
// Ask the user to enter a number using prompt(). Use the modulus (%) operator to find the remainder when the number is divided by 2.

let num = Number(prompt("Enter Number"));
let Remainder = num % 2;
console.log("Remainder: ", Remainder);

// Q10. Mini Calculator
// Create a simple calculator using prompt(). Ask the user to enter two numbers and perform the following operations:
// 1. Addition
// 2. Subtraction
// 3. Multiplication
// 4. Division

let Num1 = Number(prompt("Enter Your First Number"));
let Num2 = Number(prompt("Enter Your Second Number"));
let Operation = prompt("Which operation would you like to perform + , - , * , /...?");
Operation = Operation.toLowerCase().trim();
if (Operation == "+") {
    console.log(Num1+Num2);
}
else if (Operation == "-") {
    console.log(Num1-Num2);
}
else if (Operation == "*") {
    console.log(Num1*Num2);
}
else if (Operation == "/") {
    if (Num2 == 0) {
        console.log("Error: Division by zero is not allowed.");
    }
    else {
        console.log(Num1 / Num2);
    }
}
else {
    console.log("Please Enter Valid Operator");
}