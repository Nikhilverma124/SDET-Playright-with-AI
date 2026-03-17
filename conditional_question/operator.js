const prompt=require("prompt-sync")();

let num1=Number(prompt("Enter the num1: "));
let num2=Number(prompt("Enter the num2: "));
let operator=prompt("Enter the operator: ");

switch(operator){
    case "+":
        console.log(num1+num2);
        break;

    case "-":
        console.log(Math.abs(num1-num2));
        break;

    case "*":
        console.log(num1*num2);
        break;

    case "/":
        console.log(num1/num2);
        break;
    
    default:
        console.log("Enter valid operator ");
        break;
}