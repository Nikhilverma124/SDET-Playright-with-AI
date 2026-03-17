let arr=[1,2,3,5];

for(let i=0;i<arr.length;i++){
    if(arr[i]!==arr[0]+i){
        console.log(arr[0]+i);
        break;
    }
}