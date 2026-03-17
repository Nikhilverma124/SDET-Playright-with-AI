const prompt=require("prompt-sync")();

let num=Number(prompt("Enter the num: "));

if(num>0){
    console.log("Positive");
}else if(num===0){
    console.log("zero");
}else{
    console.log("Negative");
}