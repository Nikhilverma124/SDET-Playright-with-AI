const prompt=require("prompt-sync")();
let num=Number(prompt("Enter any number"))
for(let i=1;i<=num;i++){
    for(let j=(num-i);j>=1;j--){
        process.stdout.write(" ");
    }
    for(let k=1;k<=i;k++){
        process.stdout.write(" *");
    }
    process.stdout.write("\n");
}
for(let a=1;a<=num;a++){
    for(let e=0;e<a;e++){
        process.stdout.write(" ");
    }
    for(let g=num-a;g>=1;g--){
        process.stdout.write(" *");
    }
    process.stdout.write("\n");    
}