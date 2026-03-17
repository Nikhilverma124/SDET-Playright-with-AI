const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the Number: ")); 

for(let i=1;i<=num;i++){
    for(let j=(num-i);j>=1;j--){
        process.stdout.write(" ");
    }
    for(let k=1;k<=i;k++){
        process.stdout.write(" *");
    }
    process.stdout.write("\n");    
}