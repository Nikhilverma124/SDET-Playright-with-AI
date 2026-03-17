// let sum=(a,b)=>a+b;
// console.log(sum(10,40));

// let obj={
//     name: "Nikhil",
//     greet: ()=>{
//         console.log(this.name);      //In arrow function this scope is global so that's why output is undefine
//     }
// }
// obj.greet();


let obj={
    name: "Nikhil",
    greet:function(){
        console.log(this.name);
    }
}
obj.greet();