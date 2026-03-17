const prompt=require("prompt-sync")();
let str=(prompt("Enter the num: "));

// let reverse=(str)=>{
//     let len=str.length;
//     let org="";
//     for(let i=len-1;i>=0;i--){
//         org+=str[i];
//     }
//     return org;
// }

let reverse=(str)=>{
    let org=str.split("").reverse().join("");
    return org;

}
console.log(reverse(str));