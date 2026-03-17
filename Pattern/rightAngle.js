const prompt=require('prompt-sync')();
let n=Number(prompt("Enter the number of Col: "));

for(let i=0;i<=n;i++){
    console.log("* ".repeat(i));
}