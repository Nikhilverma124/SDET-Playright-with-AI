const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let Check=()=>{
    for(let ch of s){
        if(ch>="a" && ch<="z"){
            return false;
        }
    }
    return true;
}
Check()?console.log("Yes"): console.log("No");