function user(ans){
    return new Promise((resolve,reject)=>{
        if(ans){
            resolve("resolve successfully");
        }else{
            reject(new Error("There is an Error!!"));
        }
    })
}

console.log("Hello");

async function check(ans){
    try{
        let data=await user(ans);
        console.log(data);
    }catch(error){
        console.log(error);
    }
}

check(false);
console.log("Bye");

