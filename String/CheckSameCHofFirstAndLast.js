const prompt=require("prompt-sync")();
let s=prompt("Enter the sentence: ");

let check=()=>{
    s.charAt(0).toLowerCase()===s.charAt(s.length-1).toLowerCase()? console.log("yes") : console.log("No");
}

check();