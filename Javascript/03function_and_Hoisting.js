//   Function = code ka ek reusable block jo kisi specific kaam ko karta hai.
function greet() {
    console.log("Hello!");
}
// function call 
greet();  // output :Hello!

// Parameter → function banate waqt
// Argument  → function call karte waqt

// function with input parameters 
function greet(name) {
    console.log("Hello " + name);
}
// function call 
greet("Rahul");  // output:Hello Rahul 
greet("Aman");   // Output:Hello Aman

// function having return type
function add(a, b) {
    return a + b;
}
let result = add(10, 20);
console.log(result);

// -------------------------------------------
//  Function Declaration vs Function Expression
// 1.0 Function Declaration 
function add(a, b) {
    return a + b;
}
console.log(add(10, 20));

// 2.0 Function Expression   : Isme hum function ko ek variable ke andar store karte hain.
const add = function(a, b) {
    return a + b;
};
console.log(add(10, 20));

// Main difference between function declaration and function expression is Hoisting   
// Hoisting = JavaScript ka declarations ko execution se pehle process karna.
// In function Declaration : Function ko declare karne se pehle bhi call kar sakte ho
greet();
function greet() {
    console.log("Hello");
}                                 //   output:Hello

// But function expression me ye nhi kar skte 
greet();
const greet = function() {
    console.log("Hello");
};     // Cannot access 'greet' before initialization

//---------------------------------------------------
// Types of function (function declaration and function expression and function hoisting already covered )
// 3.0 Anonymous Function:  Jis function ka apna naam nahi hota, use anonymous function kehte hain

const greet = function() {
    console.log("Hello");
};

// 4.0 Arrow Function 
const add = function(a, b) {
    return a + b;
};  // this is the normal function and below is the arrow function: function keyword ko hatakar right side parameter ke arrow laga dete hai 
const add = (a, b) => {
    return a + b;
};

// 5.0 Default parameter : Agar argument nahi diya toh default value use kar sakte ho.
function greet(name = "Guest") {
    console.log("Hello " + name);
}
greet();

// 6.0 Rest Parameter : Jab pata nahi ho kitne arguments aayenge: ...numbers saare arguments ko ek array mein collect kar leta hai.
function add(...numbers) {
    console.log(numbers);
}
add(10, 20, 30, 40);

// 7.0 Callback Function : Ek function ko dusre function ke argument ke roop mein pass karna callback concept ka basic idea hai.
function greet(name) {
    console.log("Hello " + name);
}

function processUser(callback) {
    callback("Rahul");
}
processUser(greet);  // output:Hello Rahul
// processUser(greet); isme greet function ko argument ki tarah pass kiya 

// 8.0 Higher Order function : function ko argument ke roop mein accept kare, ya function return kare
function calculate(a, b, operation){
    return operation(a, b);
}
function add(x, y) {
    return x + y;
}
console.log(calculate(10, 20, add));

// 9.0 IIFE Immediately Invoked Function : Function create karte hi immediately execute ho jata hai.
(function() {
    console.log("Hello");
})();   // Output :Hello

// 10 Nested Function : Ek function ke andar doosra function.
function outer() {
    function inner() {
        console.log("Inner function");
    }
    inner();
}
outer();  // Output :Inner function

// Another example : 

function greet(){
    console.log("How are you doing Today ! ");
}
function greetMe(greet,fullName){
    console.log("Hello ",fullName);
    greet();
}
greetMe(greet,"Shubham Singh");

// 11 Constructor Function : Old-style JavaScript mein objects banane ke liye constructor functions use hote the.
function Person(name, age) {
    this.name = name;
    this.age = age;
}
let p1 = new Person("Rahul", 20);
console.log(p1.name);   // Output :Rahul




