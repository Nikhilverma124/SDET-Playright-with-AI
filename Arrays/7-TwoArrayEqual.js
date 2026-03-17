let arr1=[1,2,3,4,5];
let arr2=[1,2,3,4,7];

let check=true;

for(let i=0;i<arr1.length;i++){
    if(arr1[i]!==arr2[i]){
        check=false;
        break;
    }
}

check ?console.log("Equal") : console.log("Not Equal");