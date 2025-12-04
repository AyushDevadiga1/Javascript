import { createServer } from 'http';
const PORT = process.env.PORT;
const users = [
    { id:1 , name:'Jiren'},
    { id:2 , name:'Vilgax'},
    { id:3 , name:'Griffith'}
];

// logger middleware
const logger = (req,res,next) => {
    console.log(` ${req.url} ${req.method}`);
    next();
};

//JSON middleware
const jsonMiddleware = (req,res,next) =>{
    res.setHeader('Content-type' , 'application/json');
    next();
};

//Route handler for GET /api.users
const getUsersHandler = (req,res) =>{
    res.write(JSON.stringify(users));
    res.end();
};

const getUsersByIDHandler = (req,res) =>{
    const id = req.url.split('/')[3];
    const user = users.find((user) => user.id === parseInt(id));
        if(user){
            res.setHeader('Content-Type' ,'application/json');
            res.write(JSON.stringify({user}));
            res.end();     
        }else {
            res.setHeader('Content-Type' ,'application/json');
            res.statusCode = 404;
            res.write(JSON.stringify({ msessage : 'User Not found'}));
            res.end();    
        }
};

//Route handler for POST rewuest
const createUserHandler = (req,res) =>{
    let body = '';

    //Listen for data
    req.on('data', () => {
        body += chunk.toString();
    });
    req.on('end', () => {
        const newUser = JSON.parse(body);
        users.push(newUser);
        res.statusCode = 201;
        res.write(json.stringify());
        res.end();
    });
}

//Not found Handler
const notFoundHandler = (req,res) =>{
    res.statusCode = 404;
    res.write(JSON.stringify({message: 'Route Not Found'}));
    res.end();
};


const server = createServer((req,res)=>{
    logger(req,res,()=>{
        jsonMiddleware(req,res,()=>{
            if(req.url ==='/api/users' && req.method === 'GET'){
                getUsersHandler(req,res);
            }else if(req.url.match(/\/api\/users\/([0-9]+)/) && req.method === 'GET'){
                getUsersByIDHandler(req,res);
            }else if(req.url ==='/api/users' && req.method === 'POST'){
                createUserHandler(req,res);
            }else {
                notFoundHandler(req,res);
            }
        });
    });
});

server.listen(PORT,()=>{
    console.log(`Server running on ${PORT}`);
})