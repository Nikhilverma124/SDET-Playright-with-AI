const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let frqCount=()=>{
    let ans={};
    s=s.split("");
    for(let ch of s){
        ans[ch]=(ans[ch]||0)+1;
    }
    return ans;

}
console.log(frqCount());