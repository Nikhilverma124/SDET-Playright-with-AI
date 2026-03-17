const person={
    greet(){
        return "hello";
    }
}
const student={
    greet(){
        return super.greet() + "  hi my name is student";
    }
}
Object.setPrototypeOf(student,person);
console.log(student.greet());