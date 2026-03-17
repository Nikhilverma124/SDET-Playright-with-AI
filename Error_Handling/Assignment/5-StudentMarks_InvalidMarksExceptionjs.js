import { customError } from "./CustomError.js";

function CheckMarks(marks){
    if(marks<0 || marks>100){
        throw new customError("InvalidMarksException");
    }else{
        console.log("Correct Marks");
    }
}

try{
    CheckMarks(101);
}catch(err){
    console.log(err.message);
}