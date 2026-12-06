function calculateSubtotal (quantity, unitPrice) {
    return quantity * unitPrice;
}

function calculateDiscount (subtotal, discount){
    return subtotal - discount;
}

function isValidQuantity (quantity) {
    return quantity > 0;
}

function getOrderStatus (isPaid) {
    if (isPaid) {
        return "CONFIRMED";
    }
    return "AWAITING_PAYMENT";
}

const subtotal = calculateSubtotal(1000, 3.00);
const Discount = calculateDiscount(subtotal, 300);
console.log(subtotal);
console.log(Discount);
console.log(isValidQuantity(500));
console.log(isValidQuantity(-50));
console.log(getOrderStatus(true));
console.log(getOrderStatus(false));