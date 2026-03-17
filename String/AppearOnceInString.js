const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let appear=()=>{
    let obj={};
    for(let ch of s){
        obj[ch]=(obj[ch]||0)+1;
    }

    for(let k in obj){
        if(obj[k]===1){
            console.log(k);
        }
    }
}
console.log(appear());