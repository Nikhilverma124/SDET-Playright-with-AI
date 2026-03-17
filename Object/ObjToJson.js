const obj={
    name:"Nikhil",
    Status:"200",
    token:["abc123","hi"]
}

const jsonObj=JSON.stringify(obj);        //convert obj to json obj
console.log(jsonObj);

const obj1=JSON.parse(jsonObj);   // convert json to js obj
console.log(obj1);
console.log(obj1.token[1]);


const obj3=`{
    "name":"Kunal",
    "roll":20
}`
console.log(obj3);
const conv=JSON.parse(obj3);
console.log(typeof(conv));