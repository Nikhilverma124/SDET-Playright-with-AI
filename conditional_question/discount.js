const prompt=require("prompt-sync")();

let amount=Number(prompt("Enter the num1: "));

if(amount>=1000){
    
    console.log(amount-(.1*amount));
}else{
    console.log(amount);
}