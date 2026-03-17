arr1=[1,2,3,4,5];
arr2=[1,2,3,4,5];

arr3=[...arr1,...arr2];
arr3.sort((a,b)=>a-b);
console.log(arr3)