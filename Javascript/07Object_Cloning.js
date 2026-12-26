// let obj = {
//     age:25,
//     wt:85,
//     ht:168
// };

// console.log(obj);
// obj.color = "white"; // Runtime pe object ki def me change kar skte hai thats why object are called dynamic in nature
// console.log(obj);



//--------- Object Cloning -----------

// 1.0 Object cloning using Spread Operator (...Name_jo_Coph_hoga)

let student1 = {
    name: "Rahul",
    age: 20,
    course: "CSE"
};

let student2 = { ...student1 };

student2.name = "Aman";

console.log(student1);// { name: 'Rahul', age: 20, course: 'CSE' }
console.log(student2);// { name: 'Aman', age: 20, course: 'CSE'}


// 2 Using Object.assign(): Create a new empty object {} and copy the properties of student1 into it.

let student1 = {
    name: "Rahul",
    age: 20
};
let student2 = Object.assign({}, student1);
student2.name = "Aman";
console.log(student1.name); // Rahul
console.log(student2.name); // Aman

// do purane ko ek sath naye me daal skte hai 
let currJob = {
    job:"Manager",
    salary:150000
};
let person = Object.assign({},student1,currJob);
console.log(person);   // { name: 'Rahul', age: 20, job: 'Manager', salary: 150000 }


// 3 Important: Shallow Copy 
// The spread operator performs a shallow copy.
// This becomes important when your object contains another object.
let student1 = {
    name: "Rahul",

    address: {
        city: "Lucknow",
        pincode: 226001
    }
};

let student2 = { ...student1 };

student2.name = "Aman";

student2.address.city = "Delhi";

console.log(student1.name);
console.log(student1.address.city);


// 4 Deep Cloning 
// If you want to completely copy nested objects too, you can use:structuredClone()

let student1 = {
    name: "Rahul",
    address: {
        city: "Lucknow",
        pincode: 226001
    }
};
let student2 = structuredClone(student1);
student2.address.city = "Delhi";
console.log(student1.address.city); // Lucknow
console.log(student2.address.city); // Delhi


// 5 Another common method: JSON
// This can perform a deep copy for JSON-compatible data, but it has limitations, so structuredClone() is generally preferable for deep cloning.
let student1 = {
    name: "Rahul",
    address: {
        city: "Lucknow"
    }
};
let student2 = JSON.parse(JSON.stringify(student1));

student2.address.city = "Delhi";

console.log(student1.address.city); // Lucknow
console.log(student2.address.city); // Delhi


// ----- Summary -----------
let b = a;              // ❌ Reference copy

let b = { ...a };       // ✅ Shallow clone

let b = Object.assign({}, a); // ✅ Shallow clone

let b = structuredClone(a);   // ✅ Deep clone