const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

let upper=()=>s.toUpperCase();
let lower=()=>s.toLowerCase();

console.log(upper()," ",lower());
