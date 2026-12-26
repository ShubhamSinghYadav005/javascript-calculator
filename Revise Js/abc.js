// function add(a,b){
//     return a+b;
// }
// console.log(add(4,5));
// const hello = function(){
//     console.log("Hello Ji");
// }
// hello();
// setTimeout(hello(),3000);
// setTimeout(()=> {
//     console.log("hello ji");
// },2000);

function getData() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // resolve("User data received");
            reject("Network error");
        }, 2000);
    });
}

let promise = getData()
    promise.then((data) => {
        console.log(data);
    })
    promise.catch((error) => {
        console.log(error);
    });