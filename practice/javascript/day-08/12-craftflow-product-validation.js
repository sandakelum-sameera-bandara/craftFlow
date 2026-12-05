// Requirement 1 — Product availability
// An inactive product must not be accepted.

// Requirement 2 — Customer authentication
// A customer must be logged in before submitting a quotation.

// Requirement 3 — Quantity validation
// Quantity must be positive and greater than or equal to the product's minimum quantity.

// Requirement 4 — Pricing type
// If the pricing type is MANUAL, display:
// This product requires manual quotation review.
// If it is FIXED, display:
// This product is eligible for automatic pricing.

// Requirement 5 — Display the final result
// Your program should produce a clear message indicating whether the customer can proceed.


const productName = "Business Card";
const productCategory = "Printing";
const isProductActive = true;
const quantity = 56;
const minimumQuantity = 100;
const isCustomerLoggedIn = true;
const pricingType = "MANUAL";

if (!isProductActive) {
    console.log("Product is unavailable");
} else if (!isCustomerLoggedIn) {
    console.log("Customer must be logged in to place an order");
} else if (quantity <= 0 || quantity < minimumQuantity) {
    console.log(`Invalid quantity for ${productName}.`);
} else if (pricingType === "MANUAL") {
    console.log("This product requires manual quotation review.");
} else if (pricingType === "FIXED") {
    console.log("This product is eligible for automatic pricing.");
} else {
    console.log("Invalid pricing type.");
}