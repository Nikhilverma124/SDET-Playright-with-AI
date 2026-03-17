import { customError } from "./CustomError.js";

class BankAccount{
    Balance;
    constructor(balance){
        this.Balance=balance;
    }

    Withdrow(amount){
        if(amount>this.Balance){
            throw new customError("InsufficientBalanceException");
        }else{
            console.log("Withdrow Successfully!!");
            this.Balance-=amount;
        }
    }

    checkBalance(){
        console.log(this.Balance);
    }
}

let obj1=new BankAccount(1000);

try{
    obj1.Withdrow(1100);
}catch(err){
    console.log(err.message);
}