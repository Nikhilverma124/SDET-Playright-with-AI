const prompt=require("prompt-sync")();
class Bank{
    #Balance=1000;

    deposit(amount){
        this.#Balance+=amount;
        console.log("Deposit Successfully!!");
    }
    widhrow(amount){
        if(this.#Balance>amount){
            console.log("widhrow successfully!!");
            this.#Balance-=amount;
        }else{
            console.log("Insufficent Balance!!");
        }
    }
    Balance(){
        return this.#Balance;
    }
}

let obj1=new Bank();

let obj2=new Bank();

let obj3=new Bank();


let account=prompt("Enter the account name :  ");

switch(account){
    case obj1:
        console.log("Option 1:deposit, 2:widhrow , 3:Check Balance");
        let option=Number("Enter the option: ");
        while(option!==-1){
            if(option===1){
                let amount=Number(prompt("Enter the amount: "));
                obj1.deposit(amount);
            }
            option=Number(prompt("Enter the option: "));
        }
}