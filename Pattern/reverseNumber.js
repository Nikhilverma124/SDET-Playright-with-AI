const prompt=require("prompt-sync")();
let n=Number(prompt("Enter the Number: "));

for(let i=n;i>=0;i--){
    for(let j=1;j<=i;j++){
        process.stdout.write(j+" ");
    }
    console.log();
}