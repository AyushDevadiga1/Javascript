// const person1 = {
//     name : 'Kai Hiwatari',
//     age : 17,
//     bitbeast : 'Dranzer',
//     teams : {
//         1 : 'Blade Sharks',
//         2 : 'Blade Breakers',
//         3 : 'Blitzkreig Boys',
//         4 : 'BBA'
//     },
//     introduction : () => { console.log(`Hello , I am ${person1.name}`) }
// };

// console.log(person1.name)
// console.log(person1['teams']);
// person1.introduction();


// //Consructors

// function Car(model,year,color){
//     this.model = model,
//     this.year = year,
//     this.color = color
//     this.drive = function() { console.log(`You are driving a ${this.color} ${this.model}.`)}
// }

// const car1 = new Car ('Kawasaki',1696,'Red')
// const car2 = new Car ('Ford',1686,'Violet')

// console.log(car1.model);
// console.log(car2.drive());


// //ES6-Classes , Inhereitance and SuperClasses
// class listOfProducts{
//     constructor(cart = ['Apple' ,'Mango','Pineapple']){
//         this.cart = cart;
//     }
//     displayCart(){
//         console.log(`Cart Elements : ${this.cart} `);
//     }
// }
// class Products extends listOfProducts{
//     static owner = 'Class';
//     static defaultFunction(){
//         console.log(`This is a static function accessed by any object in the class`);
//     }
//     constructor(name,price){
//         super();
//         this.name = name;
//         this.price = price;
//     }

//     displayProduct(){
//         console.log(`This is a ${this.name} of ${this.price} Rupees`);
//     }
// }


// const product1 = new Products('Banana',10);
// const list1 = new listOfProducts();

// product1.displayProduct();
// console.log(Products.owner);
// product1.displayCart();

