const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let count=()=>{
    s=s.split(" ");
    return s.length;
}
console.log(count());