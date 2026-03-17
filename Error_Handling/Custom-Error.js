class customError extends Error{
    constructor(message){
        super(message);
        this.name="Hi bro I modified the name";
        this.stack="Hi bro i modified the stack";
    }
}

let check=(a)=>{
    if(a<18){
        throw new customError("Hi Modified by Nikhil");
    }
    return "access granted";
}

try{
    let ans=check(16);
    console.log("output");
}catch(error){
    console.log(error.name);
    console.log(error.message);
    console.log(error);
}