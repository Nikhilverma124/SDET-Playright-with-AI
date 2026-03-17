const prompt=require("prompt-sync")();
let num=Number(prompt("Enter the number: "));

let factorial=(num)=>{
    if(num===0){
        return 1;
    }
    let answer=num*factorial(num-1);
    return answer;
}

console.log(factorial(num));

