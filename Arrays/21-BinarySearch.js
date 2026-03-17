let arr=[1,2,3,4,5];
let target=6;

let check=()=>{
    for(let i=0;i<arr.length-1;i++){
        if(arr[i]>arr[i+1]){
            return false;
        }
    }
    return true;
}
let ans=false;
if(check()){
    let start=0;
    let end=arr.length-1;
    while(start<=end){
        let mid=Math.floor((start+end)/2);
        if(arr[mid]===target){
            ans=true;
            break;
        }else{
            if(target<arr[mid]){
                end=mid;
            }else{
                start=mid+1;
            }
        }
    }
}

ans?console.log("yes find"): console.log("Not found");