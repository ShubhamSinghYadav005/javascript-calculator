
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