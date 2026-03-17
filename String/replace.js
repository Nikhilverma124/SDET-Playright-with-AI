const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

let replace=()=>{
    let cpy="";

    for(let ch of s){
        if(ch===" "){
            cpy+=",";
        }else{
            cpy+=ch;
        }
    }
    return cpy;
}
console.log(replace());