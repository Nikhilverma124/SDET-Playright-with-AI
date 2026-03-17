class Student{
    constructor(name,rollNo){
        this.name=name;
        this.rollNo=rollNo;
    }
}

Student.prototype.class="IX";
Student.prototype.display=function(){
    console.log(this.name,"  ",this.rollNo,"  ",this.class);
}

let student1=new Student("Nikhil",102);
student1.display();