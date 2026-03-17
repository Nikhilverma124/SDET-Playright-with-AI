let a=12;
let b="Nikhil";
let c=true;
let d;
let e=null;

console.log(typeof(a),"  ",typeof(b),"  ",typeof(c),"  ",typeof(d),"  ",typeof(e),"  ");

let f=[10,20,30,40];

let obj={
    name:"Nikhil",
    age : 23

}

function example(){
    let b="Hi"
}

console.log(typeof(f),"  ",typeof(obj),"  ",typeof(example))




// Type Coercion / conversion

// Number to string

let num=10;
num=String(num);
console.log(typeof(num));
console.log(typeof(10+num));
console.log(typeof(10-num));

