const prompt=require("prompt-sync")();
class BankAccount{
    name;
    AccountNo;
    constructor(name,AccountNo){
        this.name=name;
        this.AccountNo=AccountNo;
    }
    display(){
        console.log(this.name,"    ",this.AccountNo);
    }
}

//let obj=prompt("Enter the Obj: ");
let name=prompt("Enter the Name : ");
let AccountNo=Number(prompt("Enter the account NO: "));

let obj=new BankAccount(name,AccountNo);

obj.display();

