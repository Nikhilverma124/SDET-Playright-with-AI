let arr=[1,2,3,1,2,3,4,4];
// let obj={};

// for(let n of arr){
//     obj[n]=0;
// }

// let ans=Object.keys(obj);
// console.log(ans);

//
let ans=[arr[0]];
for(let val of arr){
    if(!ans.includes(val)){
        ans.push(val);
    }
}
console.log(ans);