// If the product is inactive, reject the request.
// If quantity is zero or negative, reject the request.
// If quantity is less than the minimum, reject the request.
// If the pricing type is MANUAL, explain that manual quotation review is needed.
// Otherwise, report that the request is eligible for automatic price calculation.

// Test these scenarios:
/*
Product active	Quantity	Pricing type	Expected result
true	        1000	    MANUAL	        Manual review required
false	        1000	    MANUAL	        Product unavailable
true	        0	        FIXED	        Invalid quantity
true	        50	        FIXED	        Below minimum quantity
true	        1000	    FIXED	        Eligible for automatic pricing
*/
const productName = "Business Card";
const isProductActive = true;
const quantity = 1000;
const minimumQuantity = 100;
const pricingType = "MANUAL";

if (!isProductActive) {
    console.log(`Product "${productName}" is inactive.`);
} else if (quantity <= 0) {
    console.log(`Quantity for "${productName}" is invalid.`);
} else if (quantity < minimumQuantity) {
    console.log(`Quantity for "${productName}" is below the minimum required.`);
} else if (pricingType === "MANUAL") {
    console.log(`Manual quotation review is needed for "${productName}".`);
} else {
    console.log(`"${productName}" is eligible for automatic price calculation.`);
}