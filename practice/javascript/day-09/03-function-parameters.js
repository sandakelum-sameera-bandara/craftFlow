function greetCustomer (customerName = "Customer") {
    console.log(`Welcome, ${customerName}!`)
}

function displayProduct (productName, quantity, isActive) {
    console.log(`Product: ${productName}`);
    console.log(`Quantity: ${quantity}`);
    console.log(`Active: ${isActive}`);
}

function calculateSubtotal (quantity, unitPrice) {
    const subtotal = quantity * unitPrice;
    console.log(subtotal);
}

greetCustomer();
greetCustomer("Amal");
displayProduct("Business Card", 1000, true);
calculateSubtotal(1000, 2.50);
calculateSubtotal(500, 3.00);
calculateSubtotal(200, 5.00);