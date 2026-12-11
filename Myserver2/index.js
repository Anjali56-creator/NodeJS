const http=require("http");
const fs=require("fs");
const url=require("url");
const myServer=http.createServer((req,res)=>{
  if(req.url==="/favicon.icon") return res.end();
const log = `${Date.now()}: ${req.method} ${req.url} New Req Received\n`;
  fs.appendFile("log2.txt",log,(err)=>{
      switch(req.url){
        case "/":
            res.end("HomePage");
            break;
            case "/about":
                res.end("Anjali");
                break;
                case "/search":
                    res.end("search");
                    break;
                    case "/signup":
                        res.end("signup");
                        break;
                        default:
                            res.statusCode=404;
                            res.end("404 Not Found");

    }
})
  })
   
myServer.listen(4000,()=>{
    console.log("Server is running on port 4000")
})
