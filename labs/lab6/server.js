const http = require("http");
http.createServer((req,res)=>{res.setHeader("Content-Type","text/plain");res.setHeader("X-Content-Type-Options","nosniff");res.end("Hello safe user");}).listen(3000);
