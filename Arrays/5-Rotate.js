let arr=[1,2,3,4,5];
let change=new Array(arr.length);

let k=3;
let l=k-1;
let n=arr.length;

for(let i=0;i<arr.length;i++){
    let index=(i+k)%n;
    change[index]=arr[i];
    
}
console.log(change);
