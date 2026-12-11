const fs = require("fs");

//async
fs.writeFileSync("./test.txt","hellllllooo sync");

//async
fs.writeFile("./test2.txt","hellllllooo async",(err)=>{
})