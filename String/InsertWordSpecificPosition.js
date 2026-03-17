const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");
let word=prompt("Enter the word: ");
let position=Number(prompt("Enter the position: "));

let insert=()=>{
    let ans=s.slice(0,position)+word+" "+s.slice(position);
    return ans;
}
console.log(insert());