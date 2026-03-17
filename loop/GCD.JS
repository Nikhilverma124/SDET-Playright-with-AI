const prompt=require("prompt-sync")();
let num1=Number(prompt("Enter the num1 : "));
let num2=Number(prompt("Enter the num2: "));
let m=Math.max(num1,num2);
let ans;
for(let i=1;i<=Math.floor(m/2);i++){
    if(num1%i===0 && num2%i===0){
        ans=i;
    }else{
        continue;
    }
}
console.log(ans);