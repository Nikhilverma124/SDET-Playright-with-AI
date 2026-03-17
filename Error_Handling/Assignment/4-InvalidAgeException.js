import { customError } from "./CustomError.js";

function checkAge(age){
    if(age>=18){
        console.log("Successfully");
    }else{
        throw new customError("InvalidAgeException");
    }
}

try{
    checkAge(15);
}catch(err){
    console.log(err.message);
}