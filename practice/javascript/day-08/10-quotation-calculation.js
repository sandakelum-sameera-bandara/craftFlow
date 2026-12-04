const productName = "Business Card";
const quantity = 1000;
const unitPrice = 2.50;
const discount = 250;

const subtotal = quantity * unitPrice;
const finalTotal = subtotal - discount;

console.log(`Quotation Summary`);
console.log(`------------------`);
console.log(`Product: ${productName}`);
console.log(`Quantity: ${quantity}`);
console.log(`Subtotal: Rs. ${subtotal}`);
console.log(`Discount: Rs. ${discount}`);
console.log(`Final Total: Rs. ${finalTotal}`);
