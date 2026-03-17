let arr=["abc","abcd","a","ab"];

let ans=arr[0];
let l=arr[0].length;

for(let i=1;i<arr.length;i++){
    if(arr[i].length>l){
        ans=arr[i];
        l=arr[i].length;
    }
}
console.log(ans);