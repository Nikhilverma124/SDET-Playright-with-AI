const prompt=require("prompt-sync")();
// 1. Create an array and find the sum of all elements


// let size=Number(prompt("Enter the size of array : "));
// let arr=new Array(size);
// let ans=0;
// for(let i=0;i<arr.length;i++){
//     arr[i]=Number(prompt("Enter the element: "));
//     ans+=arr[i];

// }
// console.log(ans);


//2. Find the largest and smallest number in an array

// let size=Number(prompt("Enter the size of array : "));
// let arr=new Array(size);
// let largest=Number.MIN_SAFE_INTEGER;
// let smallest=Number.MAX_SAFE_INTEGER;
// for(let i=0;i<arr.length;i++){
//     arr[i]=Number(prompt("Enter the element: "));
//     largest=Math.max(largest,arr[i]);
//     smallest=Math.min(smallest,arr[i]);
    
// }
// console.log("Largest: ",largest,"    ", "smallest: ",smallest);


//3. Count even and odd numbers in an array

// let size=Number(prompt("Enter the size of array : "));
// let arr=new Array(size);
// let even=0;
// let odd=0;
// for(let i=0;i<arr.length;i++){
//     arr[i]=Number(prompt("Enter the element: "));
    
//     arr[i]%2===0 ? even++ : odd++;
// }
// console.log(`even: ${even} , odd: ${odd}`);


//4. Reverse an array without using built-in methods

// let size=Number(prompt("Enter the size of array : "));
// let arr=new Array(size);
// for(let i=0;i<size;i++){
//     arr[i]=Number(prompt("Enter the value: "));
// }
// let start=0;
// let end=size-1;
// while(start<end){
//     [arr[start],arr[end]]=[arr[end],arr[start]];
//     start++;
//     end--;
// }
// console.log(arr);

//5. Remove duplicate elements from an array
// let arr = [1, 2, 2, 3, 4, 4, 5];

// let uniqueArr = arr.reduce((acc, curr) => {
//     if (!acc.includes(curr)) acc.push(curr);
//     return acc;
// }, []);

// console.log(uniqueArr);

//6. Find the second largest element in an array

// let arr=[1,3,2,6,7,8];

// let largest=arr[0];
// let second=0;
// for(let i=1;i<arr.length;i++){
//     if(arr[i]>largest){
//         second=largest;
//         largest=arr[i];
//     }else if(largest<arr[i] && arr[i]>second){
//         second=arr[i];
//     }
// }
// console.log(second);

//7. Sort an array in ascending order (without using .sort())

let arr=[5,4,7,2,1];

for(let i=0;i<arr.length;i++){
    for(let j=0;j<arr.length-1;j++){
        if(arr[j]>arr[j+1]){
            let temp=arr[j];
            arr[j]=arr[j+1];
            arr[j+1]=temp;
        }
    }
}
console.log(arr);


//8. Merge two arrays and remove duplicates

// arr1=[1,2,3,4,5];
// arr2=[1,2,3,4,5,6,7];
// arr3=[...arr1,...arr2];
// let ans=arr3.reduce((acc,curr)=>{
//     if(!acc.includes(curr)){
//         acc.push(curr);
//     }
//     return acc;
// },[]);
// console.log(ans);



//9. Find common elements between two arrays
// let arr1=[1,2,3,4,5];
// let arr2=[1,2,6,7,9];
// let ans=[];
// for(let i=0;i<arr1.length;i++){
//     if(arr2.includes(arr1[i])){
//         ans.push(arr1[i]);
//     }
// }
// console.log(ans);



//10. Rotate an array to the right by one position

// let arr=[1,2,3,4,5];
// let ans=new Array(5);
// let r=3;

// for(let i=0;i<arr.length;i++){
//     ans[(i+r)%arr.length]=arr[i];
// }
// console.log(ans);

