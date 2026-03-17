class Student{
    school;
    constructor(school){
        this.school=school;
    }
}
class subjectMarks extends(Student){
    Math;
    physics;
    chemistry;
    constructor(school,math,physics,chemistry){
        super(school);
        this.Math=math;
        this.physics=physics;
        this.chemistry=chemistry;
    }
}
class result extends(subjectMarks){
    r;
    constructor(school,math,physics,chemistry,r){
        super(school,math,physics,chemistry);
        this.r=r;
    }
}

let obj=new result("Ryan International school", 80,90,70,"pass");
console.log(obj);