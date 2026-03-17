class Person{
    name;
    age;
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
    displayInfo(){
        console.log(`name: ${this.name}  age: ${this.age}`);
    }
    static StaticFunction(){
        console.log("Hi I am a Static Function");
    }
}

class Student extends Person{
    rollNo;
    constructor(name,age,rollNo){
        super(name,age);
        this.rollNo=rollNo;
    }

    greet(){
        console.log("welcome!!");
    }
    info(){
        super.displayInfo();
        console.log("Roll No: ",this.rollNo);
    }
}
class Teacher extends Person{
    subject;
    constructor(name,age,subject){
        super(name,age);
        this.subject=subject;
    }
    info(){
        super.displayInfo();
        console.log("Subject: ",this.subject);
    }
}

let std1=new Student("Nikhil",23,101);
let std2=new Student("Kunal",22,102);
let std3=new Student("Jatin",24,103);

let teacher1=new Teacher("Ruchika Mam",26,"SDET");
let teacher2=new Teacher("Swati Mam",28,"Math");

std1.greet();
std2.info();

teacher1.info();

Person.StaticFunction();