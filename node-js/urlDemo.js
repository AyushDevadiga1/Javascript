import url, { fileURLToPath } from 'url';

const urlString = 'http://www.google.com/search?q=hello+world';


//URL object
const urlobj = new URL (urlString);

console.log(urlobj);

//Format
console.log(url.format(urlobj));

//import.meta.url
console.log(import.meta.url);

//fileURLtopath()
console.log(fileURLToPath(import.meta.url));

console.log(urlobj.search);

const params = new URLSearchParams(urlobj.search);
console.log(params);
params.append('limit','5')
params.delete('limit');
console.log(params);