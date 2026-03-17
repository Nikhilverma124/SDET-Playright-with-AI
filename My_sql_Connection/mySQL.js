import mysql from 'mysql2' ;

// const mysql = require("mysql2");

const connection  = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "Play2210990612?",
    database : "bank"
});

connection.connect((err)=>{
    if(err){
        console.log("Connection Failed ",err.message);
    }else{
        console.log("Connected to MySQL");
    }
});

// connection.query("Select * from course",(err,result)=>{
//     if(err) throw err;

//     console.log(result);
// })


// //insert into course 

// const sql = "INSERT into course(name,id,fees,duration) values('Course7' , 07 , 6000,70)";
// connection.query(sql,(err,result)=>{
//     if(err){ throw err};

//     console.log(result);
// })


//till here it was for MYSQL 