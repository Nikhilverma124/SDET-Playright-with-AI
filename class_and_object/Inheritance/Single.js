class Vehicle{
    color;
    type;

    constructor(color,type){
        this.color=color;
        this.type=type;
    }

}
class twoWheeler extends(Vehicle){
    Model;
    CC;
    constructor(color,type,Model,CC){
        super(color,type);
        this.Model=Model;
        this.CC=CC;
    }

    show(){
        console.log(this.color," ",this.type," ",this.Model," ",this.CC);
    }
}

let obj=new twoWheeler("white","Bike",2020,250);
console.log(obj);