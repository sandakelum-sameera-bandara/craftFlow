const productName = "Business Card";
const quantity = 1000;
const unitPrice = 2.50;
const discount = 250;

const subTotal = quantity * unitPrice;
const finalTotal = subTotal - discount;


console.log(`Product: ${productName}`);
console.log(`Subtotal: ${subTotal}`);
console.log(`Discount: ${discount}`);
console.log(`Final total: ${finalTotal}`);
console.log(`Valid quantity: ${quantity > 0}`);
console.log(`Minimum quantity met: ${quantity >= 500}`);
console.log(`Correct product: ${productName === "Business Card"}`)