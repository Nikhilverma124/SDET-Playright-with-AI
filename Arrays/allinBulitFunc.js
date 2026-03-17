// const nums=[1,2,3,4,5];
// console.log(nums);

// const double=nums.map(n=>n*2);
// console.log(double);

// const even=nums.filter(n=>n%2===0);
// console.log(even);

// const sum=nums.reduce((acc,n)=>acc+n);
// console.log(sum);

// const found=nums.find(n=>n>3);
// console.log(found);



//sorting
// const nums=[40,5,10,3];
// console.log("ascending: ",nums.sort((a,b)=>a-b));
// console.log("Desending :", nums.sort((a,b)=>b-a));


//Array Destructing
// const arr=[10,20,30];
// const[a,b,c]=arr;
// console.log(a,b,c);


//Deflaut Value
// const [x=1,y=2,z=3]=[100];
// console.log(x,y,z);

//skipping
// const[first,,third]=[1,2,3];
// console.log(first,third);

//swap

// let p=5, q=10;
// [p,q]=[q,p];
// console.log(p,q);


//spread operator
// const nums=[1,2,3,4,5];
// const copy=[...nums];   //deep copy
// copy.push(7);
// console.log("copy:",copy);
// console.log("nums: ",nums);


//spread with array value in the form of obj

const arr1=[{name:"kunal"},{name:"Nikhil"}];
const copy=[...arr1];
copy[0].name="Harsh";
console.log("org:",arr1);
console.log("copy: ", copy);

