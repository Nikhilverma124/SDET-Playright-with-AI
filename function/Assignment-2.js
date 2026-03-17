// 1. Declare variables using different keywords and display their values and types

// var name="Nikhil";

// let age=18;

// const rollNo=10;

// console.log(`Name : ${name} , type : ${typeof(name)}`);
// console.log(`age: ${age}, type: ${typeof(age)}`);
// console.log(`rollNo: ${rollNo}, type: ${typeof(rollNo)}`);


// 2. Write a program to swap two numbers with and without using a third variable

// const prompt=require("prompt-sync")();
// let num1=Number(prompt("Enter the num1: "));
// let num2=Number(prompt("Enter the num2: "));

// let WOV=(num1,num2)=>{
//     num1=(num1+num2);
//     num2=(num1-num2);
//     num1=num1-num2;
//     console.log(num1,num2);
// }

// let WV=(num1,num2)=>{
//     let num3=num1;
//     num1=num2;
//     num2=num3;
//     console.log(num1,num2);
// }
// WV(num1,num2);


// 3. Accept a number and display whether it is even or odd.

// const prompt=require("prompt-sync")();
// let num1=Number(prompt("Enter the num1: "));

// let check=(num1)=>num1%2===0? console.log("Even"): console.log("Odd");

// check(num1);



// 4. Compare two values using both loose and strict equality and print the results.

// let num1=5;
// let num2="5";

// num1==num2? console.log("true"): console.log("false");  //loose equality

// num1===num2? console.log("true"): console.log("false");  //strict equality


// 5. Demonstrate implicit type conversion by performing arithmetic between strings and numbers.

// let a=5;
// let b="5";

// let c=a+b;
// let d=a-b;

// console.log(`value of c: ${c} , type: ${typeof(c)}`);  //it concate the value and convert into string
// console.log(`value of d: ${d}, type : ${typeof(d)}`); // it convert string into number and subtract the value


// 6. Convert a string input into number, boolean, and string types explicitly and print the results

// let a="5";

// a=Number(a);
// console.log(`type: ${typeof(a)}`);

// a=Boolean(a);
// console.log(`type :${typeof(a)}`);

// a=String(a);
// console.log(`type: ${typeof(a)}`);

// 7. Write a program to find the largest among three numbers

// let a=5;
// let b=10;
// let c=7;

// if(a>=b && a>=c){
//     console.log(a);
// }else if(b>=a && b>=c){
//     console.log(b);
// }else{
//     console.log(c);
// }



// 8. Evaluate and display the result of a complex expression using arithmetic operators and explain
// the order of execution

// let result = 10 + 5 * 2 - 8 / 4 + (6 - 2) * 3;

// console.log("Result =", result);
// Step-by-Step Order of Execution
// JavaScript follows Operator Precedence (BODMAS / PEMDAS):

// Brackets ( )

// Multiplication (*) and Division (/)

// Addition (+) and Subtraction (-)

// Execution happens left → right when precedence is same.

// Given Expression
// 10 + 5 * 2 - 8 / 4 + (6 - 2) * 3
// Step 1: Solve Brackets
// (6 - 2) = 4
// Expression becomes:

// 10 + 5 * 2 - 8 / 4 + 4 * 3
// Step 2: Multiplication & Division (Left → Right)
// 5 * 2 = 10
// 8 / 4 = 2
// 4 * 3 = 12
// Now expression:

// 10 + 10 - 2 + 12
// Step 3: Addition & Subtraction (Left → Right)
// 10 + 10 = 20
// 20 - 2 = 18
// 18 + 12 = 30

// Final Output
// Result = 30


// 9. Write a program that shows the difference between pre-increment and post-increment.

// let a=10;
// let b=10;

// console.log(a++);   //post increment is increment after execution
// console.log(++b);  // pre increment  is increment before execution


// 10. Demonstrate assignment operators (+=, -=, *=, /=) with examples.

// let a=10;    
// a+=10;      // a=a+10

// let b=2;
// b*=2;       //b=b*2

// let c=10;
// c-=5;      //c=c-5

// let d=10;
// d/=2;      //d=d/2

// console.log(`a: ${a} , b: ${b}, c: ${c}, d:${d}`);


// 11. Write a program that calculates the area of a circle using user input.

// const prompt=require("prompt-sync")();
// let radius=Number(prompt("Enter the radius: "));

// let area=()=>Math.PI*radius**2;

// console.log(area());


// 12. Write a program to check whether a number lies within a given range.
// const prompt=require("prompt-sync")();
// let start=Number(prompt("Enter the start: "));
// let end=Number(prompt("Enter the End: "));
// let num=Number(prompt("Enter the number: "));

// let check=()=>(start<=num && end>=num)? console.log("Yes"): console.log("No");

// check();

// 13. Demonstrate logical operator behavior using different boolean combinations.

// let a=10;
// let b=2;

// if(a===b && a>b){
//     console.log("first condition work");
// }else if(a===b || a>b){
//     console.log("second condition work");
// }else{
//     console.log("Both condition not work");
// }


// 14. Show the result of comparing null, undefined, and 0 using equality operators..

// console.log("null == undefined :", null == undefined);
// console.log("null === undefined :", null === undefined);

// console.log("null == 0 :", null == 0);
// console.log("null === 0 :", null === 0);

// console.log("undefined == 0 :", undefined == 0);
// console.log("undefined === 0 :", undefined === 0);



// 15. Create a constant object and modify its properties. Observe the behavior

// const obj={
//     name:"Nikhil",
//     age:20,
//     rollNo:100
// }
// console.log(obj.name);
// obj.name="Verma";
// console.log(obj.name);

// 16. Display the result of dividing by zero and explain the output type.
// let a=10;
// console.log(a/0, typeof(a/0)); // output Infinity , typeof : number



// 17. Show how typeof behaves for various values including arrays and null.

// console.log(typeof 10);            // number
// console.log(typeof "Hello");       // string
// console.log(typeof true);          // boolean
// console.log(typeof undefined);     // undefined
// console.log(typeof null);          // object (special case)
// console.log(typeof [1, 2, 3]);     // object (array)
// console.log(typeof {name: "JS"});  // object
// console.log(typeof function(){});  // function
// console.log(typeof Symbol("id"));  // symbol



// 18. Write a program that evaluates multiple relational conditions using logical operators

// Using logical AND (&&)
// let eligibleForJob = (age >= 18 && salary >= 25000 && experience >= 1);
// console.log("Eligible for Job:", eligibleForJob);

// // Using logical OR (||)
// let specialAllowance = (salary > 40000 || experience > 3);
// console.log("Gets Special Allowance:", specialAllowance);

// // Using logical NOT (!)
// let notEligible = !(age >= 18);
// console.log("Not Eligible (Age Check):", notEligible);


// 19. Demonstrate the difference between NaN comparisons and check its type
// Creating NaN
// let value = 0 / 0;   // results in NaN

// Comparing NaN
// console.log("NaN == NaN :", value == NaN);
// console.log("NaN === NaN :", value === NaN);

// // Checking type
// console.log("Type of NaN :", typeof value);

// // Proper way to check NaN
// console.log("isNaN(value) :", isNaN(value));
// console.log("Number.isNaN(value) :", Number.isNaN(value));


// Output
// NaN == NaN : false
// NaN === NaN : false
// Type of NaN : number
// isNaN(value) : true
// Number.isNaN(value) : true




// 20. Write a program to calculate gross salary using arithmetic and assignment operators
// Gross Salary Calculation

// let basicSalary = 20000;

// // Calculate HRA and DA using arithmetic operators
// let hra = basicSalary * 0.20;
// let da = basicSalary * 0.10;

// // Calculate Gross Salary using assignment operator
// let grossSalary = basicSalary;
// grossSalary += hra;   // grossSalary = grossSalary + hra
// grossSalary += da;    // grossSalary = grossSalary + da

// console.log("Basic Salary:", basicSalary);
// console.log("HRA:", hra);
// console.log("DA:", da);
// console.log("Gross Salary:", grossSalary);




