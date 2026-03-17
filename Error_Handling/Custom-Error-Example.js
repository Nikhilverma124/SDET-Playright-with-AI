class Username extends Error{
    constructor(message){
        super(message);
       
    }
}
class Password extends Error{
    constructor(message){
        super(message);
       
    }
}

let checkCredential=(username,password)=>{
    if(username!=="David"){
        throw new Username("Please Enter the Valid User Name");
    }else if(password!=="1234"){
        throw new Password("Please Enter the Valid password");
    }
    return "Login Successfully";
}

try{
    let ans=checkCredential("Devid","1235");
    console.log(ans);
}catch(error){
    console.log(error.message);
}