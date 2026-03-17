class a{
    sum(){
        console.log("Parent");
    }
}
class b extends(a){
    sum(){
        console.log("child");   //it override the parent class
    }
    
}
let obj=new b();
obj.sum();