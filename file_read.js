const fs=require("fs");
const result=fs.readFileSync("./content.txt","utf-8");
console.log(result);

fs.readFile("./content.txt","utf-8",(err,result)=>{
    if(err){
        console.log(err);
    }
    else{
        console.log(result);
    }
});
