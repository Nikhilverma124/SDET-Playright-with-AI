const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the num1 : "));
let num2=Number(prompt("Enter the num2: "));

num1=num1+num2;
num2=Math.abs(num1-num2);
num1=Math.abs(num1-num2);

console.log(num1," ",num2);