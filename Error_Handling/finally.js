// try{
//     x=10;
//     x=x.toUpperCase();

// }catch(error){
//     console.log("Error Occured");
// }finally{
//     console.log("Hi i am Finally");
// }



// return concept in try and finally

let check=()=>{
    try{
    
    return "Try";

    }catch(error){
        console.log("Error Occured");
    }finally{
        return "Finally";
    }
}

console.log(check());