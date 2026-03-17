const prompt=require("prompt-sync")();
let n=Number(prompt("Enter the Number: "));
let val=1;
for(let i=1;i<=n;i++){
    for(let j=1;j<=i;j++){
        process.stdout.write(val+" ");
        val+=1;
    }
    console.log();
}