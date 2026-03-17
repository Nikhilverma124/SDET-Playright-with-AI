const PromptSync=require('prompt-sync');
const prompt=PromptSync();
let count=(num)=>{
    let r=0;
    let n=num;
    while(n>0)
    {
        n=Math.floor(n/10);
        r++;
    }
    return r;
}
let armstrong=(num,countDigit)=>{
    let org=num;

    let s=0;
    let r;
    while(num>0)
    {
        r=num%10;
        s=s+(r**countDigit);
        num=Math.floor(num/10);
    }
    if(org==s)
    {
        return true;
    }
    else{
        return false;
    }
}
let num=Number(prompt("Enter num: "));
let countDigit=count(num);
console.log("count: ",countDigit);
let ans=armstrong(num,countDigit);
console.log(ans);
