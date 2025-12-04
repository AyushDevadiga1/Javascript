// Array Object
const posts = [
    { id : 1, title:'NHK'},
    { id : 2, title:'GBN'}
];

const names = [
     
       { 'name' : 'Izumi', "Age" : 18 },
       { 'name' : 'Kyoko', "Age" : 18  }
];
const getNames = () =>  names;

//Arrow functions for returning things and functions
 const getPosts = () => posts;
 const getPostsLength = () => posts.length;

 //Export by default and normal exports
 export default getPosts;
 export { getPostsLength,getNames };
 