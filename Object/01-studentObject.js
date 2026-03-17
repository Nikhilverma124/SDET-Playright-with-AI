// let student={
//     name:"Nikhil",
//     age: 22,
//     id: 101,
//     subjectMarks:{
//         math:80,
//         science:90,
//         histry:70
//     }
    
// }
// for(let ch in student){
//     console.log(`${ch} : ${student[ch]}`);
// }

// //add property and display updated object
// student.Board="CBSE";
// console.log(`Board : ${student.Board}`);

// //delete property and verify removal
// delete student.id;
// console.log(student);


// //count number of keys
// console.log(Object.keys(student).length);

// //check exist or not keys
// Object.hasOwn(student, "rahul")?console.log("exits"): console.log("Not Exists")

// //clone an object using spread operator
// let newStudent={...student};
// console.log(newStudent);
// newStudent.subjectMarks.math=100;
// console.log(student)

// //07-and -08-clone an object using  object.assign()

// // let refernceCpy=Object.assign(student);
// // refernceCpy.name="Harsh";
// // console.log("orignal: ", student);

// // let cpy=structuredClone(student);

// // console.log("copy obj: " , cpy);

// // cpy.name="Kunal"
// // console.log(student);
// // console.log(cpy);


// //14 convert object into array of keys
// let arr=Object.entries(student);
// console.log(arr);


// //array to object
// let ArraytoObj=Object.fromEntries(arr);
// console.log(ArraytoObj);



// merge to object with overlapping keys

let obj1={
    name:"Nikhil",
    roll:123
}
let obj2={
    name :"Harsh",
    board:"CBSE"
}

let mergeVal=Object.assign({},obj1,obj2);
let reverseVal=Object.assign({},obj1,obj2);
console.log(mergeVal);
console.log(reverseVal);

JSON.stringify(mergeVal) === JSON.stringify(reverseVal)? console.log("true"): console.log("false");



