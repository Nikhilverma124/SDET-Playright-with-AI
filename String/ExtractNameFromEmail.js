const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

console.log(s.slice(0,s.indexOf("@")));