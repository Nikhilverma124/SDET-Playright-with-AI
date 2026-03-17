const prompt=require("prompt-sync")();
let s=prompt("Enter the string: ").toLowerCase();

let palindrome=()=>{
    let start=0;
    let end=s.length-1;

    while(start<end){
        if(s.charAt(start)!=s.charAt(end)){
            return false;
        }
        start++;
        end--;
    }
    return true;
}

palindrome()?console.log("Yes palindrome"): console.log("Not palindrome");

