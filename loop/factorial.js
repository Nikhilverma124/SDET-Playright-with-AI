const prompt=require("prompt-sync")();

let n=Number(prompt("Enter the number: "));
let result=1;

while(n>0){
    result*=n;
    n-=1;
}
console.log(result);