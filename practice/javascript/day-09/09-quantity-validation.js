function isValidQuantity (quantity, minimumQuantity) {
    return quantity >= minimumQuantity
       
}

console.log(isValidQuantity(-10, 100));
console.log(isValidQuantity(0, 100));
console.log(isValidQuantity(50, 100));
console.log(isValidQuantity(100, 100));
console.log(isValidQuantity(1000, 100));