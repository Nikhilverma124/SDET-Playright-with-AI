const prompt=require("prompt-sync")();
let num=Number(prompt("Enter any number"))

for(let i=0;i<num;i++){
    for(let j=0;j<num;j++){
        if(i===0){
            process.stdout.write("* ");
        }else if(i===num-1){
            process.stdout.write("* ");
        }else{
            if(j===0 || j===num-1){
                process.stdout.write("*    ");
            }else{
                process.stdout.write(" ");
            }
        }
    }
    console.log();
}