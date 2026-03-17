const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the num: "));

let square=(num)=>num*num;

console.log(square(num));