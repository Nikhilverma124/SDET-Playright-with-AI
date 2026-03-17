const prompt= require('prompt-sync')();

let principal=Number(prompt("Enter the value of Principal: "));
let time=Number(prompt("Enter the Time: "));
let rate=Number(prompt("Enter the Rate of interest: "));

let interest=(principal*rate*time)/100;
console.log("Simple interest : ",interest);


