const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the num1 : "));
let num2=Number(prompt("Enter the num2: "));

let g=Math.max(num1,num2);
let k=true;
let ans;
while(true){
    if(g%num1===0 && g%num2===0){
        console.log(g);
        break;
    }else{
        g++;
    }
}