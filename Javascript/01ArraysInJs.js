// ===============================
// JavaScript Array Built-in Methods
// ===============================

// Original Array
let arr = [10, 20, 30, 40, 50];

console.log(arr);
// Output: [10, 20, 30, 40, 50]

// ----------------------------------------------------
// push() -> End me element add karta hai
// ----------------------------------------------------
arr.push(60);

console.log(arr);
// Output: [10, 20, 30, 40, 50, 60]

// ----------------------------------------------------
// pop() -> Last element remove karta hai
// ----------------------------------------------------
arr.pop();

console.log(arr);
// Output: [10, 20, 30, 40, 50]

// ----------------------------------------------------
// unshift() -> Beginning me element add karta hai
// ----------------------------------------------------
arr.unshift(5);

console.log(arr);
// Output: [5, 10, 20, 30, 40, 50]

// ----------------------------------------------------
// shift() -> First element remove karta hai
// ----------------------------------------------------
arr.shift();

console.log(arr);
// Output: [10, 20, 30, 40, 50]

// ----------------------------------------------------
// length -> Total elements
// ----------------------------------------------------
console.log(arr.length);
// Output: 5

// ----------------------------------------------------
// includes() -> Element present hai ya nahi
// ----------------------------------------------------
console.log(arr.includes(30));
// Output: true

console.log(arr.includes(100));
// Output: false

// ----------------------------------------------------
// indexOf() -> First occurrence ka index
// ----------------------------------------------------
console.log(arr.indexOf(40));
// Output: 3

// ----------------------------------------------------
// lastIndexOf()
// ----------------------------------------------------
let nums = [10, 20, 30, 20, 50];

console.log(nums.lastIndexOf(20));
// Output: 3

// ----------------------------------------------------
// slice(start,end)
// Original array change nahi hota
 arr = [10, 20, 30, 40, 50];
console.log(arr.slice(1,4));
// Output: [20, 30, 40]

console.log(arr);
// Output: [10, 20, 30, 40, 50]

// ----------------------------------------------------
// splice(start, deleteCount, newItems)
// Original array modify hota hai
// ----------------------------------------------------
let a = [1,2,3,4,5];

a.splice(2,2,100,200);

console.log(a);
// Output: [1,2,100,200,5]

// ----------------------------------------------------
// concat()
// ----------------------------------------------------
let x = [1,2];
let y = [3,4];

console.log(x.concat(y));
// Output: [1,2,3,4]

// ----------------------------------------------------
// join()
// ----------------------------------------------------
console.log(arr.join("-"));
// Output: "10-20-30-40-50"

// ----------------------------------------------------
// reverse()
// ----------------------------------------------------
let rev = [1,2,3];

rev.reverse();

console.log(rev);
// Output: [3,2,1]

// ----------------------------------------------------
// sort()

// Normal sort : By default, sort() converts all elements to strings and sorts them alphabetically (lexicographical order), not numerically.
// output: "10" "15" "18" "24" "25" "3" "60" "8"  alphabetically sort kiya hai 

let toSort = [8,10,24,3,15,25,18,60];
toSort.sort();
console.log(toSort);

array.sort((a,b)=>a-b); // Ascending (Small → Big)   // ye dono approach jyada shi hai 
array.sort((a,b)=>b-a); // Descending (Big → Small)

// ----------------------------------------------------
// Ascending order
let sortArr = [50,2,100,25];

sortArr.sort((a,b)=>a-b);

console.log(sortArr);
// Output: [2,25,50,100]

// Descending order
sortArr.sort((a,b)=>b-a);

console.log(sortArr);
// Output: [100,50,25,2]

// ----------------------------------------------------
// forEach()
// ----------------------------------------------------
arr.forEach((value,index)=>{
    console.log(index,value);
});

/*
Output:
0 10
1 20
2 30
3 40
4 50
*/

// ----------------------------------------------------
// map()
// Naya array return karta hai
// ----------------------------------------------------
let doubled = arr.map(value=>value*2);

console.log(doubled);
// Output: [20,40,60,80,100]

// ----------------------------------------------------
// filter()
// ----------------------------------------------------
let greater = arr.filter(value=>value>25);

console.log(greater);
// Output: [30,40,50]

// ----------------------------------------------------
// find()
// ----------------------------------------------------
let found = arr.find(value => value>25);

console.log(found);
// Output: 30

// ----------------------------------------------------
// findIndex()
// ----------------------------------------------------
let idx = arr.findIndex(value=>value > 25);

console.log(idx);
// Output: 2

// ----------------------------------------------------
// some()  -->> returns the answer in bool 
// ----------------------------------------------------
console.log(arr.some(value => value > 45));
// Output: true

console.log(arr.some(value=>value>100));
// Output: false

// ----------------------------------------------------
// every()
// ----------------------------------------------------
console.log(arr.every(value=>value>5));
// Output: true

console.log(arr.every(value=>value>25));
// Output: false

// ----------------------------------------------------
// reduce()
// ----------------------------------------------------
let sum = arr.reduce((acc,value)=>acc+value,0);

console.log(sum);
// Output: 150

// ----------------------------------------------------
// flat()
// ----------------------------------------------------
let nested = [1,[2,3],[4,[5]]];

console.log(nested.flat());
// Output: [1,2,3,4,[5]]

console.log(nested.flat(2));
// Output: [1,2,3,4,5]

// ----------------------------------------------------
// flatMap()
// ----------------------------------------------------
let fm = [1,2,3].flatMap(value=>[value,value*2]);

console.log(fm);
// Output: [1,2,2,4,3,6]

// ----------------------------------------------------
// fill()
// ----------------------------------------------------
let fillArr = [1,2,3,4];

fillArr.fill(0,1,3);

console.log(fillArr);
// Output: [1,0,0,4]

// ----------------------------------------------------
// Array.from()
// ----------------------------------------------------
console.log(Array.from("Hello"));
// Output: ['H','e','l','l','o']

// ----------------------------------------------------
// Array.isArray()
// ----------------------------------------------------
console.log(Array.isArray(arr));
// Output: true

console.log(Array.isArray("Hello"));
// Output: false

// ----------------------------------------------------
// at()
// ----------------------------------------------------
console.log(arr.at(0));
// Output: 10

console.log(arr.at(-1));
// Output: 50

// ----------------------------------------------------
// keys()
// ----------------------------------------------------
for(let key of arr.keys()){
    console.log(key);
}

/*
Output:
0
1
2
3
4
*/

// ----------------------------------------------------
// values()
// ----------------------------------------------------
for(let value of arr.values()){
    console.log(value);
}

/*
Output:
10
20
30
40
50
*/

// ----------------------------------------------------
// entries()
// ----------------------------------------------------
for(let [index,value] of arr.entries()){
    console.log(index,value);
}

/*
Output:
0 10
1 20
2 30
3 40
4 50
*/


/*
## reduce() Method in JavaScript

`reduce()` array ke **saare elements ko process karke ek single value** return karta hai.

Ye single value ho sakti hai:
- Number (sum, product)
- String
- Object
- Array

---

# Syntax

```javascript
array.reduce((accumulator, currentValue) => {
    // logic
    return accumulator;
}, initialValue);
```

### Parameters

- **accumulator (acc)** → Previous result store karta hai.
- **currentValue (curr)** → Current element.
- **initialValue** → Accumulator ki starting value.

---
*/

// # Example 1: Sum of Array

// javascript code

let brr = [10, 20, 30, 40];

let sum = brr.reduce((acc, curr) => {
    return acc + curr;
}, 0);

console.log(sum);

// Output: 100
