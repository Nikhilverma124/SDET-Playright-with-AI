let arr=[1,3,2,6,7,8];

let largest=arr[0];
let second=0;
for(let i=1;i<arr.length;i++){
    if(arr[i]>largest){
        second=largest;
        largest=arr[i];
    }else if(largest<arr[i] && arr[i]>second){
        second=arr[i];
    }
}
console.log(second);