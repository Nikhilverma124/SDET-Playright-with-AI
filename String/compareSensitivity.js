const prompt=require("prompt-sync")();
let s1=prompt("Enter the s1: ");
let s2=prompt("Enter the s2: ");

let convert=(ch)=>{
    if(ch.charCodeAt()>=65 && ch.charCodeAt()<=91){
        ch=ch.charCodeAt()+32;
        ch=String.fromCharCode(ch);
        return ch;
    }else{
        return ch;
    }
}

let check=()=>{
    if(s1.length!==s2.length){
        return false;
    }else{
        for(let i=0;i<s1.length;i++){
            if(convert(s1.charAt(i))!==convert(s2.charAt(i))){
                return false;
            }
        }
    }

    return true;
}

check()? console.log("Equal"): console.log("Not equal");