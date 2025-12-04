import fs from 'fs/promises';

// //Asynchronous Version
// fs.readFile('./test.txt','utf-8',(err,data) =>{
//     if (err) throw err;
//     console.log(data);
// });

// //Synchronous Version
// const data = fs.readFileSync('./test.txt','utf-8');
// console.log(data);

// //Read with Promises .then()
// fs.readFile('./test.txt','utf-8')
// .then((data) => console.log(data))
// .catch((err) => console.log(err));

 // Async/await
 const readFile = async () => {
    try{
        const data = await fs.readFile('./test.txt','utf-8');
        console.log(data);
     } catch {
         console.log(error);
     }
 };



//Async await write
const writeFile = async() =>{
    try{
        await fs.writeFile('./test.txt',' I am writting on this file');
        console.log('The File was written');
    } catch (error){
        console.log(error);
    }
};

//Async append File
const appendFile = async() =>{
    try{
        await fs.appendFile('./test.txt','\n This is Appended text');
        console.log('File appended to...');
    } catch (error){
        console.log(error);
    }
};

writeFile();
appendFile();
readFile();