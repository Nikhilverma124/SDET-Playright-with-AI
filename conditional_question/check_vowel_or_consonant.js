const prompt=require("prompt-sync")();

let ch=prompt("Enter the character: ");

if(ch==='a' || ch==='e' || ch==='o' || ch==='u' || ch==='i'){
    console.log(`${ch} is a vowel`);
}else{
    console.log(`${ch} is a consonant`);
}