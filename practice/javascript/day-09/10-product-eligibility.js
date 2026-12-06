function isProductAvailable (isProductActive) {
    if (!isProductActive){
        return "This product is not available";
    }
    return "This product is available";
}

function isCustomerAuthenticated (isCustomerLoggedIn) {
    if (!isCustomerLoggedIn){
        return "Customer should be login";
    }
    return "Customer logged in";
}

function isValidQuantity (quantity, minimumQuantity) {
    if (quantity >= minimumQuantity){
        return "Valid quantity";
    }
    return "Invalid quantity";
}

function getPricingMessage (pricingType) {
    if (pricingType === "MANUAL"){
        return "Pricing type is manual"
    }
    return "Pricing type is fixed"
}

function checkQuotationEligibility(
    isProductActive,
    isCustomerLoggedIn,
    quantity,
    minimumQuantity,
    pricingType
) {
    if (isProductActive && isCustomerLoggedIn && quantity >= minimumQuantity && pricingType === "FIXED") {
        return "Eligible for automatic pricing";
    } else if (isProductActive && isCustomerLoggedIn && quantity >= minimumQuantity && pricingType === "MANUAL") {
        return "Manual quatation review"
    }else if (!isProductActive && isCustomerLoggedIn && quantity >= minimumQuantity && pricingType === "MANUAL") {
        return "Product unavailable";
    } else if (isProductActive && !isCustomerLoggedIn && quantity >= minimumQuantity && pricingType === "FIXED") {
        return "Authentication required";
    } else if (isProductActive && isCustomerLoggedIn && quantity < minimumQuantity && pricingType === "FIXED") {
        return "Invalid quantity";
    } else {
        return "Not elgible.";
    }
    // if (!isProductAvailable(isProductActive)) {
    //     return "Product is not available for quotation.";
    // } else if (!isCustomerAuthenticated(isCustomerLoggedIn)) {
    //     return "Customer is not authenticated for quotation.";
    // } else if (!isValidQuantity(quantity, minimumQuantity)) {
    //     return "Quantity is not valid for quotation.";
    // } else if (pricingType === "MANUAL") {
    //     return "This product requires manual quotation review.";
    // } else if (pricingType === "FIXED") {
    //     return "This product is eligible for automatic pricing.";
    // } else {
    //     return "Invalid pricing type.";

    // }
}

console.log(checkQuotationEligibility(true,true,1000,1000,"MANUAL"));
console.log(checkQuotationEligibility(false,true,1000,1000,"MANUAL"));
console.log(checkQuotationEligibility(true,false,1000,1000,"FIXED"));
console.log(checkQuotationEligibility(true,true,50,1000,"FIXED"));
console.log(checkQuotationEligibility(true,true,1000,1000,"FIXED"));