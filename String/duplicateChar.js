const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let duplicate=()=>{
    let start=1;
    let end=s.length;
    let cpy="";

    while(start<end-1){
        if(s.slice(start,end).includes(s.charAt(start-1))){
            if(!cpy.includes(s.charAt(start-1))){
                cpy+=s.charAt(start-1);
                start++;
            }else{
                start++;
            }
        }else{
            start++;
        }

    }
    return cpy;
}
console.log(duplicate());