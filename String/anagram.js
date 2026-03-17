const prompt=require("prompt-sync")();
let s1=prompt("Enter the string: ").toLowerCase();
let s2=prompt("Enter the string: ").toLowerCase();

let anagram=()=>{
    if(s1.length!==s2.length){
        return false;
    }

    for(let ch of s1){
        if(!s2.includes(ch)){
            return false;
        }
    }
    return true;
}

anagram()? console.log("Anagram"): console.log("Not anagram");