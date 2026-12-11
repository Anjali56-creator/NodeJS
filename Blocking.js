const fs=require("fs");
//blocking
console.log("start the read file");
const result=fs.readFileSync("./content.txt","utf-8");
console.log(result);

console.log("after the read file");
