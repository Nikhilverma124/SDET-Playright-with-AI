const prompt= require('prompt-sync')();

let grade=Number(prompt("Enter the Grade:  "));

if(grade>=90){
    console.log(`Grade : A`);
}else if(grade>=80 && grade<90){
    console.log(`Grade : B`);
}else if(grade>=70 && grade<80){
    console.log(`Grade: C`);
}else if(grade>=40 && grade<70){
    console.log(`Grade: D`);
}else{
    console.log(`Fail`);
}