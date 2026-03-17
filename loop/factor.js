const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the num1 : "));

for(let i=1;i<=Math.floor(num1/2);i++){
    if(num1%i===0){
        console.log(i);
    }else{
        continue;
    }
}