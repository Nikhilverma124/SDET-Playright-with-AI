const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the num: "));
let num2=Number(prompt("Enter the number: "));

let largest=(num1,num2)=>num1>=num2? console.log(num1): console.log(num2);

largest(num1,num2);