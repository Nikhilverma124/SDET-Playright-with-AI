const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let capital=()=>{
    // let cpy=s.charAt(0).toUpperCase();
    // for(let i=1;i<s.length;i++){
    //     if(s.charAt(i-1)===" "){
    //         cpy+=s.charAt(i).toUpperCase();
    //     }else{
    //         cpy+=s.charAt(i);
    //     }
    // }
    // return cpy;

    s=s.split();
    let ans="";
    for(let i=0;i<s.length;i++){
        ans+=s[i].capital();
    }
    return ans;
}
console.log(capital());