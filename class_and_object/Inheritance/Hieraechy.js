class Bebo{
    salary;
    Level;
    constructor(salary,Level){
        this.salary=salary;
        this.Level=Level;
    }
}
class TestingDepartment extends(Bebo){
    Type;
     
    constructor(salary,Level,Type){
        super(salary,Level);
        this.Type=Type;
        
    }
}
class DevlopmentDepartment extends(Bebo){
    Type;
    constructor(salary,Level,Type){
        super(salary,Level);
        this.Type=Type;
    }
}

let Jatin=new TestingDepartment(50000,2,"Automation");
let Nikhil=new DevlopmentDepartment(40000,1,"FrontEnd");

console.log(Jatin);
console.log(Nikhil);