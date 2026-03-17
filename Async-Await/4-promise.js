async function getUser(){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            resolve("Hi bro this side Resolve!!");
        })
    })
}
console.log("start");

getUser()
    .then(data=>console.log(data))
    .catch(err=>console.log(err))
    .finally(console.log("Finally"));

console.log("End");