/* // Exercise A
const price = 500;

console.log(totalPrice);

Error type - referenceError
Reason - totalPrice cannot be accessible because totalPrice has not been declared.
Corrected code - 
const price = 500;

console.log(price);


// Exercise B
const product = null;

console.log(product.name);

Error type - TypeError
Reason - cannot access the name property of null
Corrected code - 
const product = {id: 1, name: "Business Card"};

console.log(product.name);


// Exercise C
const items = new Array(-10);

Error type - rangeError
Reason - an array connot have a negative length
Corrected code - 
const items = new Array(5);



// Exercise D
if (true {
    console.log("Active");
}

Error type - syntaxError
Reason - missed the closing bracket given condition
Corrected code - 
if (true) {
    console.log("Active");
}


 */