const obj={
    name:"Nikhil",
    age:22,
    Id: 101
}

console.log(obj);

//second way

const obj1=new Object(obj);
//obj1.name="Nikhil";
console.log(obj1);


const obj2={schoolBoard: "CBSE"};
const obj3=Object.create(obj2);
console.log(obj3.schoolBoard);