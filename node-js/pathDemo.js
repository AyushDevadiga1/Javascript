import path from 'path';
import url from 'url';

const filepath = './dir1/dir2/dir3/test.txt';

//Basename
console.log(path.basename(filepath));

//Dirname
console.log(path.dirname(filepath));

//Extension
console.log(path.extname(filepath));

//Parse (object of all)
console.log(path.parse(filepath));

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log(__filename,__dirname);

//join 
const filepath2 = path.join(__dirname,'new','testtext.txt');
console.log(filepath2);

//resolve
const filepath3 = path.resolve(__dirname,'new1','test2.txt');
console.log(filepath3);
