// //CommanJS
// const {generateRandomdNumber,celsiusToFarenheit} = require('./utils');

// console.log(generateRandomdNumber());
// console.log(celsiusToFarenheit(0));


// ES Module
//Importing Default imports and explicitly from the other files
import getPosts,{getPostsLength} from './postController.js';

console.log(getPostsLength());
console.log(getPosts());
