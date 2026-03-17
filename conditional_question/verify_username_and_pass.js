const prompt=require("prompt-sync")();
let username=prompt("Enter the username: ");
let pass=prompt("Enter the password: ");

const pre_username="Nikhil";
const pre_pass="12345";


if(username===pre_username && pass===pre_pass){
    console.log("Welcome Nikhil");
}else{
    console.log("Invalid username and password");
}