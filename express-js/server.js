import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import posts from './routes/posts.js';
import logger from './middleware/logger.js';
import errorHandler from './middleware/error.js';
import notFound from './middleware/notFound.js';
const port = process.env.PORT || 8000;

//Get the filename
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

//Static Folder
app.use(express.static(path.join(__dirname,'public')));


// app.get('/',(req,res) => {
//     // res.send('<h1>Hello Everyone</h1');
//     res.sendFile(path.join(__dirname,'public','index.html'));
// });

// app.get('/about',(req,res) => {
//     // res.send('<h1>About Page</h1');
//     res.sendFile(path.join(__dirname,'public','about.html'));
// });

//Bdoy Parser Middleware
app.use(express.json());
app.use(express.urlencoded({ extended : false }));

//Logger Middleware
app.use(logger);

//Routes
app.use('/api/posts',posts);

//Error Handlers

app.use(notFound);
app.use(errorHandler);


app.listen(port,() => {
    console.log('Server is running');
})