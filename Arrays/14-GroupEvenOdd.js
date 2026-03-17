let arr=[1,2,3,4,5,6,7,8,9,10];
let group=arr.reduce((acc,curr)=>{
    if(curr%2===0){
        acc.even.push(curr);
    }else{
        acc.odd.push(curr);
    }
    return acc;
},{even:[],odd:[]});

console.log(group);