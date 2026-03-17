const prompt=require("prompt-sync")();
let n=Number(prompt("Enter the Number: "));

let k=true;
for(let i=0;i<n;i++){
    for(let j=0;j<n;j++){
        if(k){
            process.stdout.write("1 ");
            k=false;
        }else{ 
            process.stdout.write("0 ");
            k=true;
        }
    }
    k=true;
    console.log();
}