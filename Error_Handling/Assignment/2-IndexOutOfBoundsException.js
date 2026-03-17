import { customError } from ".\CustomError.js";

function loop(index){
    for(let i=0;i<index;i++){
        i=i+1;
    }
}

try{
    loop(4);
    console.log("hello");
}catch(error){
    console.log("outOfBound");
}

