const prompt=require("prompt-sync")();
let n=Number(prompt("Enter the num1 : "));

for(let i=n;i>=0;i--){
    console.log("* ".repeat(i));
}