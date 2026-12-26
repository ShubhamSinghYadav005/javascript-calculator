// ============================================================
//              ERROR HANDLING IN JAVASCRIPT
// ============================================================


// ============================================================
// 1. WHAT IS AN ERROR?
// ============================================================

// Error ka matlab hai program ke execution ke time
// koi unexpected problem aa jana.

// Example:

// console.log(name);

// Yahan "name" variable declare nahi hai. and direct print karane gaye.
// Isliye JavaScript ReferenceError generate karega.


// ============================================================
// 2. TYPES OF COMMON ERRORS
// ============================================================


// --------------------
// A. SyntaxError
// --------------------

// Syntax galat likhne par SyntaxError hota hai.

// Example:

// let x = ;      // ❌ SyntaxError

// JavaScript is code ko properly samajh hi nahi paata.


// --------------------
// B. ReferenceError
// --------------------

// Aise variable ko access karna jo exist nahi karta.

// console.log(username);   // ❌ ReferenceError


// --------------------
// C. TypeError
// --------------------

// Jab kisi value par invalid operation perform karte hain.

// let num = 10;

// num.toUpperCase();      // ❌ TypeError
// Number par toUpperCase() method nahi hota.


// --------------------
// D. RangeError
// --------------------

// Jab value allowed range ke bahar chali jaaye.

// let arr = new Array(-1);   // ❌ RangeError


// ============================================================
// 3. try...catch
// ============================================================

// try block me hum aisa code likhte hain
// jisme error aa sakta hai.

// Agar try ke andar error aata hai,
// to program directly crash hone ke bajay
// catch block execute hota hai.

try {

    console.log("Program started");

    console.log(username);    // ❌ ReferenceError

    console.log("Program ended");

}
catch (error) {

    console.log("Error aa gaya!");

}


// Output:

// Program started
// Error aa gaya!

// Notice:
// "Program ended" execute nahi hua
// kyunki error ke baad try block ka execution stop ho gaya.


// ============================================================
// 4. catch ME ERROR OBJECT
// ============================================================

// catch ke andar jo "error" variable hai,
// usme error ki information hoti hai.

try {

    console.log(username);

}
catch (error) {

    console.log(error);

}


// Output kuch aisa hoga:

// ReferenceError: username is not defined


// ============================================================
// 5. error.name
// ============================================================

// error.name se error ka type pata kar sakte hain.

try {
    console.log(username);
}
catch (error) {
    console.log(error.name);
}

// Output:
// ReferenceError


// ============================================================
// 6. error.message
// ============================================================

// error.message se actual error message milta hai.

try {
    console.log(username);
}
catch (error) {
    console.log(error.message);
}

// Output:
// username is not defined


// ============================================================
// 7. error.stack
// ============================================================

// error.stack error ki detailed information deta hai,
// including error type aur location.

try {

    console.log(username);

}
catch (error) {

    console.log(error.stack);

}


// ============================================================
// 8. try...catch WITH ALL INFORMATION
// ============================================================

try {
    let result = 10 / 0;
    console.log(result);
    console.log(username);
}
catch (error) {
    console.log("Error Name    :", error.name);
    console.log("Error Message :", error.message);
    console.log("Error Stack   :", error.stack);
}
// Error Name    : ReferenceError
// Error Message : username is not defined
// Error Stack   : ReferenceError: username is not defined


// ============================================================
// 9. finally
// ============================================================

// finally block ALWAYS execute hota hai.

// Error aaye ya na aaye,
// finally execute hoga.

try {

    console.log("Trying...");

}
catch (error) {

    console.log("Error!");

}
finally {

    console.log("Finally executed!");

}

// Output:

// Trying...
// Finally executed!


// ============================================================
// 10. finally WITH ERROR
// ============================================================

try {
    console.log(username);     // Error
}
catch (error) {
    console.log("Error handled");
}
finally {
    console.log("Finally executed");
}

// Output:

// Error handled
// Finally executed


// ============================================================
// 11. throw
// ============================================================

// Hum khud bhi manually error generate kar sakte hain
// using "throw".

throw new Error("Something went wrong!");



// Isliye practical code me throw ko try...catch ke saath
// use karna useful hota hai.

// Normal Error:Jab JavaScript khud kisi invalid operation/code ki wajah se error generate karta hai.
// Example: Invalid code
//    ↓
// JavaScript automatically creates Error Object
//    ↓
// Error is thrown
//    ↓
// catch(error) receives Error Object
// Error Object Conceptually 
// {
//     name: "ReferenceError",
//     message: "username is not defined"
// }
// ---- Output----
// ReferenceError
// username is not defined

// ----------- Thrown Error ------
// Jab programmer khud throw keyword se error generate/throw karta hai.
try {
    throw new Error("Invalid data!");
}
catch (error) {
    console.log(error.name);
    console.log(error.message);
}
// --- Flow -----------
// new Error("Invalid data!")
//    ↓
// Error Object created
//    ↓
// throw → Error Object thrown
//    ↓
// catch(error) receives Error Object
// ----- Error Object Conceptualy ------
// {
//     name: "Error",
//     message: "Invalid data!"
// }
// ----- Output ----
// Error
// Invalid data!

// ⚠️ Is line ke baad neeche ka normal code
// execute nahi hoga agar throw uncaught hai.
// ============================================================
// 12. throw + try...catch
// ============================================================

try {
    throw new Error("Invalid data!");
}
catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:

// Error
// Invalid data!


// ============================================================
// 13. USER INPUT VALIDATION USING throw
// ============================================================

function checkAge(age) {
    if (age < 18) {
        // Hum khud error create kar rahe hain
        throw new Error("Age must be 18 or above");
    }
    return "You are eligible";
}
try {
    console.log(checkAge(15));
}
catch (error) {
    console.log("Error:", error.message);
}
// Output:
// Error: Age must be 18 or above


// ============================================================
// 14. throw DIFFERENT TYPES OF ERRORS
// ============================================================

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
try {
    console.log(divide(10, 0));
}
catch (error) {
    console.log(error.message);
}

// Output:
// Cannot divide by zero


// ============================================================
// 15. BUILT-IN ERROR OBJECTS
// ============================================================

// JavaScript me different built-in Error types hain.

// Error
// TypeError
// ReferenceError
// SyntaxError
// RangeError
// URIError
// EvalError


// Example:

try {
    throw new TypeError("Wrong data type!");
}
catch (error) {
    console.log(error.name);
    console.log(error.message);
}

// Output:

// TypeError
// Wrong data type!


// ============================================================
// 16. MULTIPLE ERROR TYPES HANDLE KARNA
// ============================================================

try {
    let num = 10;
    num.toUpperCase();    // TypeError
}
catch (error) {
    if (error instanceof TypeError) {
        console.log("TypeError occurred");
    }
    else if (error instanceof ReferenceError) {
        console.log("ReferenceError occurred");
    }
    else {
        console.log("Some other error occurred");
    }

}


// ============================================================
// 17. NESTED try...catch
// ============================================================

// Ek try ke andar doosra try bhi ho sakta hai.

try {
    console.log("Outer try");
    try {
        console.log(username);    // Error
    }
    catch (error) {
        console.log("Inner error handled");
    }
}
catch (error) {

    console.log("Outer error handled");

}

// Output:

// Outer try
// Inner error handled


// ============================================================
// 18. try...catch WITH FUNCTION
// ============================================================

function getUser() {
    // Error generate kar rahe hain
    throw new Error("User not found");
}
try {
    getUser();
}
catch (error) {
    console.log("Error:", error.message);
}

// Output:

// Error: User not found


// ============================================================
// 19. REAL-LIFE EXAMPLE
// ============================================================

// Suppose hume user ka data process karna hai.

function processUser(name, age) {
    if (!name) {
        throw new Error("Name is required");
    }
    if (age < 18) {
        throw new Error("User must be 18 or older");
    }
    return "User processed successfully";
}
try {
    console.log(processUser("Rahul", 20));
}
catch (error) {
    console.log("Something went wrong:", error.message);
}
finally {
    console.log("Process completed");
}


// Output:

// User processed successfully
// Process completed


// ============================================================
// 20. COMPLETE ERROR HANDLING EXAMPLE
// ============================================================

function calculate(a, b) {
    // Check whether values are numbers
    if (typeof a !== "number" || typeof b !== "number") {
        throw new TypeError("Both values must be numbers");
    }

    // Check division by zero
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}


try {

    console.log("Calculation started");

    let result = calculate(10, 0);

    console.log("Result:", result);

}
catch (error) {

    console.log("Something went wrong!");

    console.log("Error Type:", error.name);

    console.log("Message:", error.message);

}
finally {

    console.log("Calculation finished");

}


// ============================================================
// 21. IMPORTANT CONCEPT
// ============================================================

// try
// ↓
// Error aaya?
// ↓
// YES → catch
//       ↓
//       error handle karo
//       ↓
// finally
//
// Error nahi aaya?
// ↓
// try complete
// ↓
// finally


// ============================================================
// 22. SIMPLE SYNTAX TO REMEMBER
// ============================================================

/*

try {

    // Code jisme error aa sakta hai

}
catch (error) {

    // Error handle karo

}
finally {

    // Ye hamesha execute hoga

}

*/


// ============================================================
// 23. QUICK REVISION
// ============================================================

/*

try
    → Risky code likhte hain.

catch
    → Error ko handle karte hain.

finally
    → Hamesha execute hota hai.

throw
    → Khud manually error generate karte hain.

Error
    → Error object create karta hai.

error.name
    → Error ka type batata hai.

error.message
    → Error ka message batata hai.

error.stack
    → Detailed error information deta hai.


IMPORTANT:

let b = a;

    → Reference copy


try {

}
catch {

}

    → Error handling


throw new Error("message");

    → Manually error generate


*/