const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ");

let LongestWord=()=>{
    s=s.split(" ");
    let ans=s[0];

    for(let i=1;i<s.length;i++){
        if(ans.length<s[i].length){
            ans=s[i];
        }
    }
    return ans;
}

console.log(LongestWord());
