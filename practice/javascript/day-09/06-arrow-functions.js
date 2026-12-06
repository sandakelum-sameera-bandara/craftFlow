const greetCustomer = (name) =>{
    return `Welcome, ${name}`;
}

console.log(greetCustomer("Amal"));

function calculateSubtotal (quantity, unitPrice) {
    return quantity * unitPrice;
}

console.log(calculateSubtotal(1000, 3.00));

const validQuantity = function (quantity) {
    if (quantity > 0){
        return "Valid Quantity";
    }

    return "Invalid Quantity";
}

console.log(validQuantity(1000));
console.log(validQuantity(-10));

const isProductActive = (isActive) => {
    if (!isActive){
        return "Product is not available at the moment";
    }
    return "Product is available";
}

console.log(isProductActive(true));
console.log(isProductActive(false));
