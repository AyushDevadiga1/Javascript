function generateRandomdNumber(){
    return Math.floor(Math.random()*10)+1;
}
function celsiusToFarenheit(celsius){
    return(celsius*9)/5+32;
}
// CommanJS
module.exports = 
{
    generateRandomdNumber,celsiusToFarenheit
};