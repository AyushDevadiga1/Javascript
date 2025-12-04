import http from'http';
import fs from 'fs/promises';
import url from 'url';
import path from'path';

// const __filename = url.fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);


// const server = http.createServer( async (req,res) => {
//     try{
//         if(req.method === 'GET'){
//             if(req.url === '/'){
//                 res.writeHead(200,{"content-type":"text/plain"});
//                 res.end("<h1>NodeJS is alive</h1>");
//             } else if(req.url === '/about') {
//                 fs.readFile(path.join(__dirname,'public','index.html'),'utf-8',(err,data) => {
//                     if(err) throw err;
//                     fs.read(data);
//                 });
//             } 
//             else {
//                 throw Error;
//             }
//         } else {
//             res.writeHead(405,{"content-type":"text/plain"});
//             res.end("Server used different method");
//         }
//     } catch{

//     }
// });

// server.listen(5000,() => {
//     console.log("The Server is Alive.");
// });

import { getNames } from './postController.js';
console.log(getNames());