const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

let BI=()=>{
    let cpy=s.split("").reverse().join("");
    return cpy;
}
//console.log(BI());

let WBI=()=>{
    let cpy="";
    for(let i=s.length-1;i>=0;i--){
        cpy+=s.charAt(i);
    }
    return cpy;
}
console.log(WBI());