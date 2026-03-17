let sum=(...n)=>{
    let count=n.reduce((acc,i)=>acc+=i);
    return count;
}
console.log(sum(1,2,3,4,5));