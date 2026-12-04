const productName = "Business card";
const isProductActive = true;
const quantity = 0;


if (!isProductActive) {
    console.log("Product is unavailable");
} else if (quantity <= 0) {
    console.log("Quantity must be greater than zero");
} else {
    console.log(`${productName} is available`);
}