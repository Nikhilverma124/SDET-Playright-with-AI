class a{
    constructor(){
        console.log("parent");
    }
    display(){
        console.log("display Parent");
    }
}
class b extends(a){
    constructor(){
        super();
        console.log("child");
    }
    display(){
        super.display();
        
    }
}
let obj=new b();
obj.display();