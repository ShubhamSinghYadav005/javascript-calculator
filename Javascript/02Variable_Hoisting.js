// --------------------
// starting with var , var is globle scoped variable and function scoped 
var x = 10;
console.log(x);  // Output:10

// Now Hoisting 
console.log(x);  // Output:undefined      
var x = 10;  

//❗ Error nahi aaya kyoki : JavaScript conceptually isko roughly aise treat karta hai:
var x;                  //  var x = 10;  Declaration    → var x   → hoisted ✅  ie sirf declaration is hoisted not the initialisation
console.log(x);         // Initialization → x = 10      → hoisted ❌
x = 10;

// var ko redeclare and reassign bhi kar skte hai 
// and var function scoped hota hai 
function test() {
    var x = 10;
}
console.log(x);  // Output:Error aayega as x is not defined


//------------------------------------------------
/*------ starting Let -----*/
//------------------------------------------------

console.log(a);
let a = 25;      // Output  :ReferenceError: Cannot access 'a' before initialization

/* "Agar let hoist nahi hota, toh error a is not defined kyun nahi?"
Actually let hoist hota hai, lekin uski declaration aur initialization ke beech ek special zone hota hai: Aur TDZ end tabhi hota hai jab initialisation complete hoti hai*/ 
console.log(y); // ❌ ReferenceError : 
let y = 10;

/*   var   → before initialization → undefined
     let   → before initialization → ReferenceError
     const → before initialization → ReferenceError    */ 


// -------------------------------------
/*------- const ----------*/
// const bhi moreover same let jaisa behave karta hai but const ko declare ke sath hi initialize karna padta hai 
// and redeclare or reassign nhi kar skte hai 


/*
var
→ hoisted
→ undefined
→ redeclare ✅
→ reassign ✅

let
→ hoisted
→ TDZ
→ redeclare ❌
→ reassign ✅

const
→ hoisted
→ TDZ
→ redeclare ❌
→ reassign ❌
→ initialization compulsory
*/ 

//  Example understanding the scope of variables 
var a = 10;
{
    let a = 20;
    const b = 30;
    console.log(a);
    console.log(b);
}
console.log(a);
// Output :
// 20
// 30
// 10
//   let aur const block scoped hote hain.


// Example 2  of understanding the scope of variables 
var x = 10;
{
    let y = 20;
    const z = 30;

    console.log(x); // 10
    console.log(y); // 20
    console.log(z); // 30
}
console.log(x); // 10
console.log(y); // ❌ Error
console.log(z); // ❌ Error

// x → var, function scope
// y → let, block scope
// z → const, block scope


// Note : let aur const hoist hote hain, but initialization se pehle TDZ mein hote hain, isliye access nahi kar sakte.

/* 
             HOISTING
                │
       ┌────────┼────────┐
       ↓        ↓        ↓
      var      let      const
       │        │        │
   undefined    │        │
       │        ↓        ↓
       │       TDZ      TDZ
       │        │        │
       ↓        ↓        ↓
   initialize initialize initialize

   */
  

   // =====================================================
// 1. VARIABLE DECLARATION
// =====================================================

// Sirf variable declare kiya hai
let age;

console.log(age); // undefined


// =====================================================
// 2. DECLARATION + INITIALIZATION
// =====================================================

// Declaration → let age
// Initialization → = 20

age = 20;

console.log(age); // 20


// =====================================================
// 3. REASSIGNMENT
// =====================================================

// Existing variable ki value change karna
// Isko REASSIGNMENT kehte hain

age = 21;

console.log(age); // 21


// =====================================================
// 4. var, let, const
// =====================================================

var a = 10;
let b = 20;
const c = 30;

console.log(a); // 10
console.log(b); // 20
console.log(c); // 30


// =====================================================
// 5. REASSIGNMENT
// =====================================================

// var → reassignment allowed
a = 100;

// let → reassignment allowed
b = 200;

// const → reassignment NOT allowed
// c = 300; // ❌ TypeError


console.log(a); // 100
console.log(b); // 200
console.log(c); // 30


// =====================================================
// 6. REDECLARATION
// =====================================================

// var ko same scope mein redeclare kar sakte hain

var x = 10;
var x = 20; // ✅ Allowed

console.log(x); // 20


// let ko same scope mein redeclare nahi kar sakte

let y = 10;
// let y = 20; // ❌ SyntaxError


// const ko same scope mein redeclare nahi kar sakte

const z = 10;
// const z = 20; // ❌ SyntaxError


// =====================================================
// 7. GLOBAL SCOPE
// =====================================================

// Function aur block ke bahar declare kiya gaya variable
// global scope mein hota hai

var globalVar = "I am global";
let globalLet = "I am also global";
const globalConst = "I am also global";


function showGlobalVariables() {

    // Function ke andar global variables ko access kar sakte hain

    console.log(globalVar);   // I am global
    console.log(globalLet);   // I am also global
    console.log(globalConst); // I am also global
}

showGlobalVariables();


// =====================================================
// 8. FUNCTION SCOPE - var
// =====================================================

function testVar() {

    // var function-scoped hai
    // Isliye x sirf is function ke andar available hai

    var x = 100;

    console.log(x); // 100
}

testVar();

// console.log(x); // ❌ Error
// x function ke bahar available nahi hai


// =====================================================
// 9. BLOCK SCOPE - let
// =====================================================

if (true) {

    // let block-scoped hai
    // x sirf is {} block ke andar available hai

    let x = 200;

    console.log(x); // 200
}

// console.log(x); // ❌ Error


// =====================================================
// 10. BLOCK SCOPE - const
// =====================================================

if (true) {

    // const bhi block-scoped hai

    const y = 300;

    console.log(y); // 300
}

// console.log(y); // ❌ Error


// =====================================================
// 11. var BLOCK SCOPE FOLLOW NAHI KARTA
// =====================================================

if (true) {

    var number = 50;

}

// var block ke bahar bhi available hai
// kyunki var block scope follow nahi karta

console.log(number); // 50


// =====================================================
// 12. let BLOCK SCOPE FOLLOW KARTA HAI
// =====================================================

if (true) {

    let number2 = 60;

    console.log(number2); // 60
}

// console.log(number2); // ❌ Error
// number2 sirf if block ke andar available tha


// =====================================================
// 13. const BLOCK SCOPE FOLLOW KARTA HAI
// =====================================================

if (true) {

    const number3 = 70;

    console.log(number3); // 70
}

// console.log(number3); // ❌ Error


// =====================================================
// 14. SAME NAME - let
// =====================================================

let value = 10;

if (true) {

    // Ye outer value se DIFFERENT variable hai
    // Kyunki let block-scoped hai

    let value = 20;

    console.log(value); // 20
}

console.log(value); // 10


// =====================================================
// 15. SAME NAME - const
// =====================================================

const price = 100;

if (true) {

    // Ye outer price se DIFFERENT variable hai

    const price = 200;

    console.log(price); // 200
}

console.log(price); // 100


// =====================================================
// 16. SAME NAME - var
// =====================================================

var marks = 50;

if (true) {

    // var block scope follow nahi karta
    // Isliye ye SAME variable ko refer karega

    var marks = 80;
}

console.log(marks); // 80


// =====================================================
// 17. FUNCTION KE ANDAR SAME NAME
// =====================================================

var score = 10;

function game() {

    // Function ka apna alag scope hota hai
    // Isliye ye global score se DIFFERENT variable hai

    var score = 100;

    console.log(score); // 100
}

game();

console.log(score); // 10


// =====================================================
// 18. SHADOWING
// =====================================================

let name = "Rahul";

function student() {

    // Ye outer name ko SHADOW kar raha hai
    // JavaScript pehle current scope mein name search karega

    let name = "Aman";

    console.log(name); // Aman
}

student();

console.log(name); // Rahul


// =====================================================
// 19. SCOPE CHAIN
// =====================================================

let country = "India"; // Global Scope

function outer() {

    let state = "Uttar Pradesh"; // Outer Function Scope

    function inner() {

        let city = "Lucknow"; // Inner Function Scope

        // JavaScript pehle current scope mein search karega
        console.log(city); // Lucknow

        // city mein nahi mila
        // outer scope mein state mila
        console.log(state); // Uttar Pradesh

        // state mein nahi mila
        // global scope mein country mila
        console.log(country); // India
    }

    inner();
}

outer();

/*
    SCOPE CHAIN:

    inner()
       ↓
    outer()
       ↓
    Global

    Inner scope outer scope ke variables ko access kar sakta hai.
*/


// =====================================================
// 20. OUTER -> INNER ACCESS NAHI KAR SAKTA
// =====================================================

function parent() {

    function child() {

        let secret = "Hello";

        console.log(secret); // Hello
    }

    child();

    // console.log(secret); // ❌ Error
    // secret child() ke scope mein hai
}

parent();


// =====================================================
// 21. COMPLETE EXAMPLE
// =====================================================

var x = 10;       // Global var
let y = 20;       // Global let
const z = 30;     // Global const


function test() {

    var x = 100;      // Function ka alag x
    let y = 200;      // Function ka alag y
    const z = 300;    // Function ka alag z

    console.log("Function:", x, y, z);
    // Function: 100 200 300


    if (true) {

        var x = 1000;
        // var block-scoped nahi hai
        // Ye function wale x ko change karega

        let y = 2000;
        // let block-scoped hai
        // Ye function wale y se DIFFERENT hai

        const z = 3000;
        // const block-scoped hai
        // Ye function wale z se DIFFERENT hai

        console.log("Block:", x, y, z);
        // Block: 1000 2000 3000
    }


    console.log("After Block:", x, y, z);
    // After Block: 1000 200 300

    /*
        x = 1000
        ↓
        var block scope follow nahi karta

        y = 200
        ↓
        let block-scoped tha

        z = 300
        ↓
        const block-scoped tha
    */
}

test();


console.log("Global:", x, y, z);
// Global: 10 20 30

// =================================================
// VARIABLE
// =================================================

// Declaration:
 let x;

// Initialization:
 let x = 10;

// Reassignment:
 x = 20;

// Redeclaration:
 let x = 10;
 let x = 20; // ❌


// =================================================
// KEYWORDS
// =================================================

// var
// → Function Scoped
// → Reassignment ✅
// → Redeclaration ✅
// → Block scope ❌

// let
// → Block Scoped
// → Reassignment ✅
// → Redeclaration ❌

// const
// → Block Scoped
// → Reassignment ❌
// → Redeclaration ❌


// =================================================
// SCOPE
// =================================================

// Global Scope
//     ↓
// Function Scope
//     ↓
// Block Scope


// =================================================
// SCOPE CHAIN
// =================================================

// Inner Scope
//     ↓
// Outer Scope
//     ↓
// Global Scope

// Inner → Outer ✅
// Outer → Inner ❌


// =================================================
// SAME NAME
// =================================================

// let / const:

let x = 10;

{
    let x = 20;
}

// → 2 DIFFERENT variables


// var:

var x = 10;

{
    var x = 20;
}

// → SAME variable


// =================================================
// IMPORTANT
// =================================================

// Scope variable ki property hai,
// variable ke naam ki nahi.

// Same naam ke variables
// different scopes mein ho sakte hain.