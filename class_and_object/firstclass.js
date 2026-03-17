class student{
    id;
    name;


    display(){
        console.log(this.id,this.name);
    }
}

let obj=new student();
obj.id=22;
obj.name="Nikhil";
obj.display();