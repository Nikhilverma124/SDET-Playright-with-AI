const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();



let removeDuplicate=()=>{
    let ans="";
    for(let ch of s){
        if(!ans.includes(ch)){
            ans+=ch;
        }
    }
    return ans;
}
console.log(removeDuplicate());