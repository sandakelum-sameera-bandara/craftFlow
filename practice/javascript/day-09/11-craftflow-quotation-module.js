function calculateSubtotal (quantity, unitPrice) {
    return quantity * unitPrice;
}

function isValidQuantity (quantity, minimumQuantity) {
    return quantity >= minimumQuantity;
}

function isProductAvailable (isProductActive) {
    if (!isProductActive){
        return "Product is not available";
    }
    return "Product is available";
}

function isCustomerAuthenticated (isLoggedIn) {
    if (!isLoggedIn) {
        return "Customer is not authenticated";
    }
    return "Customer is authenticated";
}

function getPricingMessage (pricingType) {
    if (pricingType === "MANUAL") {
        return "This product requires manual quotation review."
    } else if (pricingType === "FIXED") {
        return "This product is eligible for automatic pricing."
    } else {
        return "Invalid pricing type."
    }
}

function checkQuotationEligibility(
    isProductActive,
    isLoggedIn,
    quantity,
    minimumQuantity,
    pricingType
) {
    if (!isProductAvailable(isProductActive)) {
        return "Product is not available for quotation.";
    } else if (!isCustomerAuthenticated(isLoggedIn)) {
        return "Customer is not authenticated for quotation.";
    } else if (!isValidQuantity(quantity, minimumQuantity)) {
        return "Quantity is not valid for quotation.";
    } else if (pricingType === "MANUAL") {
        return "This product requires manual quotation review.";
    } else if (pricingType === "FIXED") {
        return "This product is eligible for automatic pricing.";
    } else {
        return "Invalid pricing type.";
    }
}

console.log(checkQuotationEligibility(true,true,1000,1000,"MANUAL"));
console.log(checkQuotationEligibility(false,true,1000,1000,"MANUAL"));
console.log(checkQuotationEligibility(true,false,1000,1000,"FIXED"));
console.log(checkQuotationEligibility(true,true,50,1000,"FIXED"));
console.log(checkQuotationEligibility(true,true,1000,1000,"FIXED"));

/*----correct answer---*/
// function calculateSubtotal(quantity, unitPrice) {
//     return quantity * unitPrice;
// }

// function isValidQuantity(quantity, minimumQuantity) {
//     return (
//         Number.isInteger(quantity) &&
//         quantity > 0 &&
//         quantity >= minimumQuantity
//     );
// }

// function isProductAvailable(isProductActive) {
//     return isProductActive === true;
// }

// function isCustomerAuthenticated(isLoggedIn) {
//     return isLoggedIn === true;
// }

// function getPricingMessage(pricingType) {
//     if (pricingType === "MANUAL") {
//         return "This product requires manual quotation review.";
//     }

//     if (pricingType === "FIXED") {
//         return "This product is eligible for automatic pricing.";
//     }

//     return "Invalid pricing type.";
// }

// function checkQuotationEligibility(
//     isProductActive,
//     isLoggedIn,
//     quantity,
//     minimumQuantity,
//     pricingType
// ) {
//     if (!isProductAvailable(isProductActive)) {
//         return "Product is not available for quotation.";
//     }

//     if (!isCustomerAuthenticated(isLoggedIn)) {
//         return "Customer is not authenticated for quotation.";
//     }

//     if (!isValidQuantity(quantity, minimumQuantity)) {
//         return "Quantity is not valid for quotation.";
//     }

//     return getPricingMessage(pricingType);
// }

// // Test 1: Valid product, customer and manual pricing
// console.log(
//     checkQuotationEligibility(true, true, 1000, 100, "MANUAL")
// );

// // Test 2: Inactive product
// console.log(
//     checkQuotationEligibility(false, true, 1000, 100, "MANUAL")
// );

// // Test 3: Customer not logged in
// console.log(
//     checkQuotationEligibility(true, false, 1000, 100, "FIXED")
// );

// // Test 4: Invalid quantity
// console.log(
//     checkQuotationEligibility(true, true, 50, 100, "FIXED")
// );

// // Test 5: Fixed pricing
// console.log(
//     checkQuotationEligibility(true, true, 1000, 100, "FIXED")
// );
