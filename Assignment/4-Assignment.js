// 1. Write a function that accepts two numbers and returns their sum.
    let sum=(a,b)=>{
        return a+b;
    }

// 2. Convert a function that multiplies two numbers into both a function expression and an arrow
// function.
    let arrowMultiply=(a,b)=>{
        return a*b;
    }

    let Multiply=function(a,b){
        return a*b;
    }
// 3. Write a function that checks whether a number is prime and returns true or false.

    let even=(a)=>a%2===0;


// 4. Create a function that takes a string and returns the number of vowels in it.

    let countVowel=(str)=>{
        let count=0;
        for(let i=0;i<str.length;i++){
            if("aeiou".includes(str.charAt(i))){
                count++;
            }
        }
        return count;
    }
// 5. Write a function that calculates factorial of a number using recursion.

    let factorial=(n)=>{
        if(n===1){
            return 1;
        }
        return n*factorial(n-1);
    }
// 6. Write a function with default parameters to calculate compound interest when rate is not
// provided.

    let compoundInterest=(p,r=10,t)=>{
        let a=p*(1+r/100)**t;

        let CI=a-p;
        return Math.floor(CI);
    }
// 7. Create a function that accepts any number of arguments and returns their average.
let average=(...number)=>{
    let sum=0;
    for(let i=0;i<number.length;i++){
        sum+=number[i];
    }
    return sum/number.length;
}

// 8. Write a function that takes an array and returns a new array containing only even numbers.

    let onlyEven=(n)=>{
        let arr=new Array();
        for(let val of n){
            if(val%2===0){
                arr.push(val);
            }
        }
        return arr;
    }
// 9. Write a function that accepts an object representing a student and prints formatted details using
// template literals.
    function printStudentDetails(student) {
    console.log(`
Student Details:
----------------
Name   : ${student.name}
Age    : ${student.age}
Course : ${student.course}
Marks  : ${student.marks}
    `);
}

// object
const student1 = {
    name: "Nikhil",
    age: 20,
    course: "B.Tech",
    marks: 85
};

printStudentDetails(student1);
// 10. Create a function that calls another function passed as an argument and displays its result.
function executeFunction(callback, a, b) {
    console.log("Result:", callback(a, b));
}

function add(x, y) {
    return x + y;
}

executeFunction(add, 5, 3); 

// 11. Write a function that returns another function which increments and remembers a private
// counter value.
function createCounter(){
    let count=0;

    return function inner(){
        count++;
        return count;

    }
}

let counter=createCounter();
console.log(counter());
console.log(counter());
// 12. Write a function that determines whether two strings are anagrams.

let checkAnagram=(str1,str2)=>{
    if(str1.length!==str2.length){
        return false;
    }
    for(let i=0;i<str1.length;i++){
        if(!str1.includes(str2.charAt(i))){
            return false;
        }
    }
    return true;
}
checkAnagram("nikhil","lihkin")? console.log("anagram"): console.log("Not anagram");

// 13. Create a function factory that returns a tax calculator based on the percentage passed.
function taxCalculator(taxPercent) {

    
    return function(amount) {
        return amount + (amount * taxPercent / 100);
    };
}


const gst18 = taxCalculator(18);
const gst5 = taxCalculator(5);

console.log(gst18(1000));
console.log(gst5(1000));  

// 14. Write a function demonstrating hoisting behavior and explain the output.
console.log(a);  
var a = 10;

hello();          

function hello() {
    console.log("Hello JS");
}
// 15. Write a function that uses closure to restrict direct modification of a private variable (e.g.,
// balance management system)

function createAccount(initialBalance) {
    let balance = initialBalance;

    return {
        deposit(amount) {
            balance += amount;
            console.log(`Deposited: ${amount}`);
        },

        withdraw(amount) {
            if (amount <= balance) {
                balance -= amount;
                console.log(`Withdrawn: ${amount}`);
            } else {
                console.log("Insufficient balance");
            }
        },

        getBalance() {
            return balance;
        }
    };
}


const account = createAccount(1000);

account.deposit(500);
account.withdraw(300);
console.log("Balance:", account.getBalance());


