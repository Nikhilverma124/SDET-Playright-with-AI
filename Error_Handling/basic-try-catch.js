try{
    let x="10";
    x=x.toUpperCase();
}catch(error){
    console.log("Error Occured");
    console.log(error.name);
    console.log(error.message);
    //console.log(error.stack);
}