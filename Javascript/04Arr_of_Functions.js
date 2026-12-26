// Array of Functions 
const operations = [
  () => console.log("Hello"),
  () => console.log("World"),
  () => console.log("!")
];

operations[0](); // Hello
operations[1](); // World
operations[2](); // !


// Functions with parameters 
const mathOps = [
  (a, b) => a + b,
  (a, b) => a - b,
  (a, b) => a * b
];

console.log(mathOps[0](10, 5)); // 15
console.log(mathOps[1](10, 5)); // 5
console.log(mathOps[2](10, 5)); // 50


// Named functions 
function greet() {
  console.log("Hi");
}
function bye() {
  console.log("Bye");
}

const actions = [greet, bye];     // array 

actions[0](); // Hi
actions[1](); // Bye


// Dynamic Function selection 
const handlers = {
  add: (a, b) => a + b,
  multiply: (a, b) => a * b
};

const operations = [handlers.add, handlers.multiply];

const result = operations[1](3, 4);
console.log(result); // 12