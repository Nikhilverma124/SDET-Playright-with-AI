const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let count=()=>{
    let vowel=0;
    let con=0;
    for(let ch of s){
        if(ch>="a" && ch<="z"){
            if("aeiou".includes(ch)){
                vowel++;
            }else{
                con++;
            }
        }
    }
    console.log(`Vowel: ${vowel}, con: ${con}`);
}
count();