let arr=[1,2,3,4,5,3];
let k=6;

for(let i=0;i<i<arr.length;i++){
    for(let j=i+1;j<arr.length-1;j++){
        
        if(arr[i]+arr[j]===k){
            console.log(arr[i]," ",arr[j]);
        }
    }
}