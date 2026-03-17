const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the number: "));
let num2=Number(prompt("Enter the number: "));

let add=(num1,num2)=>num1+num2;

console.log(add(num1,num2));