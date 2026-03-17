const prompt=require("prompt-sync")();
let s=prompt("Enter the sentence: ");

let check=()=>{
    let obj={};
    for(let ch of s){
        obj[ch]=(obj[ch] || 0)+1;
    }

    for(let key in obj){
        if(obj[key]===1){
            return key;
        }
    }
    return "No"
}

console.log(check());