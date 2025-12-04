import {EventEmitter} from 'events';

const myEmitter = new EventEmitter();

function greetHandler(name){
    console.log('Welcome to the World '+name);
}

function goodbyeHandler(name) {
    console.log('GoodBye '+name);
}

//Register event listeners
myEmitter.on('greet',greetHandler);
myEmitter.on('goodbye',goodbyeHandler);

//Emit Events 
myEmitter.emit('greet','John');
myEmitter.emit('goodbye','Ryan');


//Error events
myEmitter.on('error',(err) =>{
    console.log('An error occured ');
});

//Simulate errord
myEmitter.emit('error',new Error ('Something bad is about to happen....'));