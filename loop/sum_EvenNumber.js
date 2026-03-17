const prompt=require("prompt-sync")();
let n=Number(prompt(`Enter the number: `));

let ans=0;

for(let i=2;i<=n;i++){
    if(i%2!==0){
        ans+=i;
    }else{
        continue;
    }
}
console.log(ans);