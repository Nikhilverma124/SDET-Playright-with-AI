import { customError } from "./CustomError.js";

function convert(num){
    for(let i=0;i<num.length;i++){
        if(num.charAt(i)>="0" && num.charAt(i)<="9"){
            continue;
        }else{
            throw new customError("NumberFormatException");
        }
    }
    let ans=Number(num);
    return ans;
}

try{
    console.log(convert("1b3"));
}catch(err){
    console.log(err.message);
}