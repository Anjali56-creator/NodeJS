const express=require("express");
const app = express();
app.get("/",(req,res)=>{
  return res.send("Hello homey");
})
app.get("/about",(req,res)=>{
  return res.send("Anjali");
})
const myServer=http.createServer(app);


  app.listen(4000,()=>{
    console.log("Server is running on port 4000")
  })