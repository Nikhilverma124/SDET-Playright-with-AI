import pkg from "pg" ;

const {Client} = pkg;
const client = new Client({

    user : "postgres",
    host : "localhost",
    database : "btes",
    password : "jatin@621"

});

client.connect((err)=>{
    if(err){
        console.log("Connection Failed ",err.message);
        console.log("Connection Failed ",err);
    }else{
        console.log("Connected to POSTGRESQL");
    }
});
const tab = "CREATE TABLE student ( id SERIAL PRIMARY KEY, name VARCHAR(100), age INT, course VARCHAR(100),email VARCHAR(150))";
client.query(tab,(err,result)=>{
    if(err) {
        console.error("Error Executed Query ",err.stack);
    }else{
        console.log(result.rows);

    }
    //client.end();

});