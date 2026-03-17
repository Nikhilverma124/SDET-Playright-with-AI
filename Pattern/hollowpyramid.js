const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the Number: ")); 

let left=Math.floor(((num+num)-1)/2);
let right=Math.floor(((num+num)-1)/2);

for(let i=0;i<num;i++){
    for(let j=0;j<num;j++){
        if(left===right && (i===left && i===right) ){
            process.stdout.write("* ");
            left--;
            right++;
        }else if(i===left || i===right){
            process.stdout.write("* ");
        }else{
            process.stdout.write(" ");
        }
    }
    console.log();
}