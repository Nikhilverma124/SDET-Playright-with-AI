const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the num: "));

let check=(num)=>num%2===0? console.log("Even") : console.log("odd");

check(num);
