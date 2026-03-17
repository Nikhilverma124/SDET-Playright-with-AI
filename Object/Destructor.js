const Browser=["Chrome","Firefox"];
const[b1,b2]=Browser;
console.log(b1);


//object destructor
const obj={name:"Nikhil",roll:22};
const{name,roll}=obj;
console.log(name,roll);


//defalut value + rename
const obj1={name:"Nikhil",board:"CBSE"};
const{name:pahchan, board:center}=obj1;
console.log(pahchan,center);