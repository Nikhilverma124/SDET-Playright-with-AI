const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();
let org="abbccddddd";

let occurance=()=>{
    let count=0;
    for(let ch of org){
        if(ch===s){
            count++;
        }
    }
    return count;
}
console.log(occurance());