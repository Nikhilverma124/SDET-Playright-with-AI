const prompt=require("prompt-sync")();

let num1=Number(prompt("Enter the num1: "));
let num2=Number(prompt("Enter the num2: "));
let num3=Number(prompt("Enter the num3: "));

if(num1>num2 && num1>num3){
    console.log(`Largest number: ${num1}`);
}else if(num2>num1 && num2>num3){
    console.log(`Largest number: ${num2}`);
}else{
    console.log(`Largest number: ${num3}`);
}
