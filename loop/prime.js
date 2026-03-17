const prompt=require("prompt-sync")();
let n=Number(prompt(`Enter the number: `));

let prime=false;
for(let i=2;i<=Math.floor(n/2);i++){
    if(n%i===0){
        prime=true;
        break;
    }
}
if(prime){
    console.log("Not prime");
}else{
    console.log("Yes Prime");
}