// Data Types
let name = "Viraj";
let age = 21;
let marks = 85.5;
let city;
let address = null;
let bigNumber = 12345678901234567890n;
let id = Symbol("id");

// Non-Primitive Data Types
let student = { name: "Viraj", age: 21 };
let subjects = ["Java", "Python", "JavaScript"];

function greet() {
  console.log("Hello JavaScript");
}

console.log(name, typeof name);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof city);
console.log(typeof student);
console.log(typeof subjects);
console.log(typeof greet);



// 1. var
var username = "Viraj";
var username = "Rahul";  
name = "Amit";       
console.log(name);

// 2. let
let mark = 20;
mark= 22;
console.log(mark);

// 3. const
const pi = 3.14;
console.log(pi);


// Functions

function greet() {
    console.log("Hello from JavaScript");
}
greet(); 


function add(a, b) {
    let sum = a + b;
    console.log("Addition:", sum);
}
add(10, 20);

function calculator(a, b, operation) {
    switch (operation) {
        case "+":
            return a + b;
        case "-":
            return a - b;
        case "*":
            return a * b;
        case "/":
            return b === 0 ? "Cannot divide by zero" : a / b;
        default:
            return "Invalid operation";
    }
}

let x = 20;
let y = 10;

console.log("Addition:", calculator(x, y, "+"));
console.log("Subtraction:", calculator(x, y, "-"));
console.log("Multiplication:", calculator(x, y, "*"));
console.log("Division:", calculator(x, y, "/"));
