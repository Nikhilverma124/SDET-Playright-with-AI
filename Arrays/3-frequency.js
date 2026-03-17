let arr=[1,2,1,1,2,3];
let obj={};

for(let val of arr){
    obj[val]=(obj[val]||0)+1;
}
console.log(Object.entries(obj));