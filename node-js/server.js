import http from'http';
import fs from 'fs/promises';
import url from 'url';
import path from'path';
const PORT = process.env .PORT;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// console.log(__filename,__dirname);

const server = http.createServer(async(req,res)=>{
    // res.write();
    // res.setHeader('Content-Type','text/html'); // Content-type : text/plain 
    // res.statusCode = 404;
    // console.log(req.url);
    // console.log(req.method);
 
    try{
        if(req.method ==='GET'){
            let filepath;
                if (req.url === '/' ){
                    filepath = path.join(__dirname,'public','index.html');
                    // res.writeHead(200,{'Content-type':'text/html'});
                    // res.end('<h1>Hello Everyone </h1>');
                    } else if(req.url === '/about' ){
                    filepath = path.join(__dirname,'public','about.html');
                    // res.writeHead(200,{'Content-type':'text/html'});
                    // res.end('<h1>About</h1>');
                    }else{
                    // res.writeHead(404,{'Content-type':'text/html'});
                    // res.end('<h1>Not Found</h1>');
                    throw new Error('Not Found')
                }
            const data = await fs.readFile(filepath);
            res.setHeader('content-type','text/html');
            res.write(data);
            res.end();
        } else {
            throw new Error ('Method Not Allowed')
        }
    } catch (error) {
        res.writeHead(500,{"content-type":"text/plain"});
        res.end('Server Error');
    }


});



server.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
});