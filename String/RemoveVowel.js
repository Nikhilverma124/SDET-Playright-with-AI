const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let remove=()=>{
    let ans="";
    for(let ch of s){
        if(!"aeiou".includes(ch)){
            ans+=ch;
        }
    }
    return ans;

}
console.log(remove());