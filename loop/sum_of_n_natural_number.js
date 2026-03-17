const prompt=require("prompt-sync")();

let n=Number(prompt("Enter the number: "));
let result=0;

for(let i=1;i<=n;i++){
    result+=i;
}
console.log(result);