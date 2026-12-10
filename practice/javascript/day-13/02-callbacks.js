const order = {
    product: "Poster",
    quantity: 20,
    unitPrice: 60
};


function processOrder(order, callback){
    return callback(order);
}

function displayOrderMessage(order){
    return order.product;
}

function calculateOrderTotal(order) {
    return order.quantity * order.unitPrice;
}

console.log(processOrder(order, calculateOrderTotal));