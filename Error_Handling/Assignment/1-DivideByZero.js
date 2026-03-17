import { customError } from "./CustomError.js";
function calculator(a,b){
    if(b !== 0){
        console.log(a/b);
    }else{
        throw new customError("ArithmeticException");
    }
}

try{
    calculator(10,0);
}catch(error){
    console.log(error.message);

}