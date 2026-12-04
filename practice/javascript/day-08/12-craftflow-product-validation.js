const productName = "Business Card";
const productCategory = "Printing";
const isProductActive = true;
const quantity = 1000;
const minimumQuantity = 100;
const isCustomerLoggedIn = true;
const pricingType = "MANUAL";

if (!isProductActive) {
    console.log("Product is unavailable");
} else if (!isCustomerLoggedIn) {
    console.log("Customer must be logged in to place an order");
} else if (quantity > 0 && quantity >= minimumQuantity) {
    console.log(`Valid quantity.`)
} 