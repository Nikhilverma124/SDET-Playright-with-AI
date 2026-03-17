const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");
let position=Number(prompt("Enter the position: "));

let truncate=()=>{
    if(s.length<position){
        return s;
    }else{
        let ans=s.slice(0,position)+"...";
        return ans;
    }
}
console.log(truncate());