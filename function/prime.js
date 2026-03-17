const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the number: "));

let prime=(num)=>{
    for(let i=2;i<=Math.floor(num/2);i++){
        if(num%i===0){
            return false;
        }
    }
    return true;
}
prime(num)? console.log("Prime"): console.log("Not prime");