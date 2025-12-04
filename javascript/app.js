
// console.dir(document);
// title,body,all,doctype,all[10]
// console.log(document.forms[0])

// var nameTitle = document.getElementById('header-title')

// nameTitle.textContent=' Names entered : '
// nameTitle.style.color='red';
// nameTitle.innerText = 'HEllo';
// nameTitle.innerHTML = '<div>Hello Guys </div>'

// var listItems = document.getElementsByClassName('list-items');
// console.log(listItems);
// console.log(listItems[1]);
// listItems[0].textContent=' David Goggins ';

// for (let i = 0;i<listItems.length ; i++){
//     listItems[i].style.backgroundColor='grey';
// }


// . = class | # = id | 'input' | "input[type='text']"

// var input = document.querySelector("input[type='text']");
// input.value=' Gohan '

// var submit = document.querySelector('button');
// console.log(submit)

// var item1 = document.querySelector('.list-items:nth-child(1)');
// console.log(item1.style.color='red')

// var item2 = document.querySelector('.list-items:last-child');
// console.log(item2.style.color='blue')

// var allItems = document.querySelectorAll('.list-items');

// for(let i = 0 ; i < allItems.length ; i++){
//     allItems[i].style.backgroundColor='lightgreen';
// }


// Manipulating DOM

// var itemsofList = document.querySelector('.list-items');
// console.log(itemsofList.parentNode);

// var newElement = document.createElement('div');
// newElement.setAttribute('id','div-component')

// var divText = document.createTextNode('hello World');
// console.log(divText);


// Events

var button = document.getElementById('submit-button').addEventListener('click',validateEvent);

function validateEvent(e) {
    e.preventDefault();

    console.log('Welcome my Friends ');

    let isValid = false;
    var list = document.getElementById('myList');
    var listItems = document.querySelector('.list-items')
    const name = document.getElementById('username').value.trim();
    const password = document.getElementById('password');

    if(name ==="" ){
        alert('Enter a valid name ')
    } else if ( name.length >= 12){
        alert('Max name words limit = 12')
    } else{
        console.log('Your name is '+name);
    }

    // const passwordRegex = /^(?=.*[a-z]){8,20}$/;

    // if(passwordRegex.test(password)===false){
    //     window.alert('Invalid password format');
    // } else {
    //     console.log('Welcome '+name);
    // }

        isValid = true;
        
        if(isValid==false){
            console.log('Invalid Formats specified')
        } else {
        const newLiName = document.createElement('li');
        newLiName.textContent=name;
        list.appendChild(newLiName);
        }
    // console.log(list)

}
