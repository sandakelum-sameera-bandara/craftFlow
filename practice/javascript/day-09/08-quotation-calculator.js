const calculateSubtotal = (quantity, unitPrice) => {
    return quantity * unitPrice;
}

console.log(`Subtotal: ${calculateSubtotal(1000, 2.50)}`);

const calculateDiscount = (subtotal, discount) => {
    return (subtotal * discount)/100 ;
}

console.log(`Discount: ${calculateDiscount(2500, 10)}`);

const calculateFinalTotal = (subtotal, discount) => {
    return subtotal - discount;
}

console.log(`Final Total: ${calculateFinalTotal(2500, 250)}`);