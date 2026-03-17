const prompt= require('prompt-sync')();
let num=Number(prompt("Enter the Number: "));

if(num>=10 && num<=50){
    if(num%2==0){
        console.log(`Yes this lies between 10 and 50 and it is even number`);
    }else{
        console.log(`Yes this is lies between 10 and 50 but not even number`);
    }
}else{
    console.log(`No lies between 10 and 50`);
}