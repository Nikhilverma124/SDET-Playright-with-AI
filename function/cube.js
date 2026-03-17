const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the number: "));

let cube=(num1)=>num1*num1*num1;

console.log(cube(num1));