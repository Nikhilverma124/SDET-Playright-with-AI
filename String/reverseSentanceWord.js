const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

let reverse=(str)=>{
    return str.split("").reverse().join("");
}

let solution=()=>{
    let ans="";
    s=s.split(" ");
    for(let i=0;i<s.length;i++){
        ans+=reverse(s[i])+" ";
    }
    return ans.trim();
}

console.log(solution());