const prompt=require("prompt-sync")();
let s=prompt("Enter the sentence: ");
console.log(s.length);

let removeSpace=()=>{
    ans="";
    // console.log(ans.length);
    // return ans;
    s=s.trim();

    for(let i=0;i<s.length;i++){
        if(s.charAt(i)===" "){
            continue;
        }
        if(s.charAt(i-1)===" "){
            ans+=" "+s.charAt(i);
        }else{
            ans+=s.charAt(i);
        }
    }
    return ans;

}
console.log(removeSpace());