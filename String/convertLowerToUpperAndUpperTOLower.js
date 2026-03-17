const prompt=require("prompt-sync")();
let s=prompt("Enter the sentence: ");

let convert=()=>{
    let ans="";
    for(let ch of s){
       ch===ch.toUpperCase()? ans+=ch.toLowerCase() : ans+=ch.toUpperCase();
    }
    return ans;
}
console.log(convert());