console.log("Hello, this is my first JS file!");

// Variables
// Declare variables using let, var or const

// Var
var name = "Jazirah";
name = "Doe";
console.log(name);

//let
let age=30;
age=31;
console.log(age);

//const
const pie=3.14;
console.log(pie);

// Data Types
// String (You can use single or double quotes)
let greeting = "How are you?"
console.log(greeting);

// Number (integer or float)
// Integer
let year = "2024";
console.log(year);
//float
let price = 19.99;
console.log(price);

//Boolean (true or false)
let isLoggedin = true;
console.log(isLoggedin);

//Undefined (variable declared but not assigned)
let notAssigned;
console.log(notAssigned);

// Null (explicity no value)
let emptyvalue = null;
console.log(emptyvalue);

// Objects
let person = {
    firstname: "Jazirah",
    lastname: "Doe",
    age: 25,
    isStudent: false
}
console.log(person);

// Arrays
let fruits = ["Apple", "Banana", "Orange"]
console.log(fruits);

let numbers = [1, 2, 3, 4, 5];
console.log(numbers);

let mixedArray = [1, "Hello", true, null];
console.log(mixedArray);

//Concatenation
let surname = "Smith";
let givenName = "Nasozi";
const fullName = surname + " " + givenName;
const nameStatement = "My name is"+ " " + surname + " " + givenName;
console.log(fullName);
console.log(nameStatement);

//Conditional Statements
let score;
score = 50;
//let condition = score > 50;
//if (condition)
if (score >= 50) {
// code to be executed if condition is true
console.log("You Passed")
} else {
    // code to be executed if condition is false
    console.log("You Failed");
}
// Comparison Operaters
// Equal to (==) and strict Equal to (===)
let value;
value = "10"
if ( value === 10) {
    console.log("True, they are equal"); // This will not excecute  
}
if ( value == 10) {
    console.log("True, they are equal");
}

// Not Equal to (!=) and Strict Not Equal to (!==)
let val;
val = 20;
if (val != "20") {
    console.log("True, they are not equal"); // This will not execute   
}
if (val !== "20") {
    console.log("True, they are not equal");    
}

//More than two conditions
let nun;
nun = 75;
if (nun >= 95) {
    console.log("Grade A");
} else if (nun >=85) {
    console.log("Grade B");
    
} else if (nun >=75) {
    console.log("Grade C");
    
} else {
  console.log("You have failed");    
}

//Functions
// Function Declarations
function functionName(params) {
   console.log("This is a function declaration"); 
}
// call a function
functionName();

// Function with parameters
function greet(name, age) {
    console.log("Hello, my name is " + name + " and I am " + age + " years old.");
}
 greet("Brenda", 11);
 greet("Jazirah", 22);
 greet("Isma");

 // Function with return value
 function add(a, b) {
    return a +b;
 }
 console.log(add(2, 3));
 console.log(add(378, 678))
 console.log(add(99, 7));

 //Arrow Function
 const multiply = function (x, y) {
    return x * y;
 }
 // Or using ES6 arroww function syntax
 const arrowfunc = () => {
    console.log("This is an arrow function");
 }

 const multiplyArrow = (x, y) => x * y;

 console.log(multiply(3, 4));
 console.log("This is the result of arrow function: " + multiplyArrow(3, 4));

 //Arrow function with multiple lines
 const complexFunc = (a,b) => {
    let sum = a+b;
    let product = a*b;
    let diff = b - a;
    return { sum: sum, product, difference: diff };
 } 
 console.log(complexFunc(5, 6));

 //Loops
 //For Loop
 const colors = ["Red", "Green", "Blue", "Yellow"]
 console.log(colors)
 // Methods under arrays i.e push, pop, shift, unshift, length, lengthOf, includes, slice, splice, join, concat
 // Length  
 console.log(colors.length) //4
 console.log(colors[1]) //Green
 console.log(colors[3]) //Yellow

 //push
 colors.push("Purple")
 console.log(colors) // ["Red", "Green", "Blue", "Yellow"]
 
 //Push
 // colors.push ("purple")

 

 // Using a loop to iterate through the array
 for (let i = 0; i < colors.length; i++) {
    console.log("This is from the loop " , colors);
    
 }
 

 
 
 
 
 
 



