//1. Write a program that checks whether a number is positive, negative, or zero and prints an
//appropriate message.

const prompt=require("prompt-sync")();

// let num=Number(prompt("Enter the num: "));

// let check=()=>{
//     if(num>0){
//         console.log("number is positive");
//     }else if(num===0){
//         console.log("number is zero");
//     }else{
//         console.log("number is negative");
//     }
// }

// check();

//2. Accept marks of a student and print the grade based on multiple conditions using nested decision logic.


// let marks=Number(prompt("Enter the marks: "));

// let grade=()=>{
//     if(marks>=0 && marks<=100){
//         if(marks<40){
//             console.log("F");
//         }else if(marks>=40 && marks<60){
//             console.log("D");
//         }else if(marks>=60 && marks<70){
//             console.log("C");
//         }else if(marks>=70 && marks<80){
//             console.log("B");
//         }else if(marks>=80 && marks<90){
//             console.log("A");
//         }else{
//             console.log("A+");
//         }
//     }else{
//         console.log("Enter the valid marks");
//     }
// }
// grade();

//3. Input three numbers and print the second largest among them.
//  let num1=Number(prompt("Enter the number: "));
//  let num2=Number(prompt("Enter the number: "));
//  let num3=Number(prompt("Enter the number: "));

//  let secondLargest=()=>{
//     if((num1>num2 && num1<num3) || (num1>num3 && num1<num2)){
//         return num1;
//     }else if((num2>num1 && num2<num3) || (num2>num3 && num2<num1)){
//         return num2;
//     }else{
//         return num3;
//     }
//  }
//  console.log(secondLargest());


 // 4. Write a program to display numbers from 1 to 100 that are divisible by both 3 and 5.

//  for(i=5;i<=100;i+=5){
//     if(i%3===0 && i%5===0){
//         console.log(i);
//     }else{
//         continue;
//     }
//  }

//4. Write a program to display numbers from 1 to 100 that are divisible by both 3 and 5.
// for (let i = 5; i <= 100; i+=5) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i);
//     }
// }

// 5. Leap Year Check
// let year = Number(prompt("Enter year: "));

// if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0)
//     console.log("Leap Year");
// else
//     console.log("Not a Leap Year");

// 6. Prime Number Check
// let n = Number(prompt("Enter number: "));
// let isPrime = true;

// if (n <= 1) isPrime = false;

// for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//         isPrime = false;
//         break;
//     }
// }

// console.log(isPrime ? "Prime Number" : "Not Prime");

// 7. Multiplication Table
// let num = Number(prompt("Enter number: "));

// for (let i = 1; i <= 10; i++) {
//     console.log(`${num} x ${i} = ${num * i}`);
// }

// 8. Sum of Even Numbers (1 to N)
// let N = Number(prompt("Enter N: "));
// let sum = 0;

// for (let i = 1; i <= N; i++) {
//     if (i % 2 === 0)
//         sum += i;
// }

// console.log("Sum of even numbers:", sum);

// 9. Reverse Digits of a Number
// let num = Number(prompt("Enter number: "));
// let reverse = 0;

// while (num > 0) {
//     let digit = num % 10;
//     reverse = reverse * 10 + digit;
//     num = Math.floor(num / 10);
// }

// console.log("Reversed number:", reverse);

// 10. Fibonacci Series (N Terms)
// let n = Number(prompt("Enter terms: "));
// let a = 0, b = 1;

// console.log(a);
// console.log(b);

// for (let i = 3; i <= n; i++) {
//     let c = a + b;
//     console.log(c);
//     a = b;
//     b = c;
// }

// 11. Input Until Valid Range
// let num;

// do {
//     num = Number(prompt("Enter number between 1 and 10: "));
// } while (num < 1 || num > 10);

// console.log("Valid number entered:", num);

// 12. Menu-Driven Calculator
// let choice = Number(prompt(
// `1.Add
// 2.Subtract
// 3.Multiply
// 4.Divide
// Enter choice: `
// ));

// let x = Number(prompt("Enter first number: "));
// let y = Number(prompt("Enter second number: "));

// switch (choice) {
//     case 1: console.log("Sum:", x + y); break;
//     case 2: console.log("Difference:", x - y); break;
//     case 3: console.log("Product:", x * y); break;
//     case 4: console.log("Division:", x / y); break;
//     default: console.log("Invalid choice");
// }

// 13. Right-Angle Star Pattern
// let rows = Number(prompt("Enter rows: "));

// for (let i = 1; i <= rows; i++) {
//     console.log("* ".repeat(i));
// }

// 14. Count Vowels and Consonants
// let str = prompt("Enter a string: ").toLowerCase();
// let vowels = 0, consonants = 0;

// for (let ch of str) {
//     if (ch >= 'a' && ch <= 'z') {
//         if ("aeiou".includes(ch))
//             vowels++;
//         else
//             consonants++;
//     }
// }

// console.log("Vowels:", vowels);
// console.log("Consonants:", consonants);

// 15. Login Attempts (3 Chances)
// const correctUser = "admin";
// const correctPass = "1234";

// let attempts = 3;

// while (attempts > 0) {
//     let user = prompt("Enter username: ");
//     let pass = prompt("Enter password: ");

//     if (user === correctUser && pass === correctPass) {
//         console.log("Login Successful");
//         break;
//     } else {
//         attempts--;
//         console.log("Wrong credentials. Attempts left:", attempts);
//     }
// }

// if (attempts === 0) {
//     console.log("Account Locked");
// }