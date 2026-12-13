const products = [
    {
        id: 1,
        name: "Business Card",
        price: 5.50,
        isActive: true
    },
    {
        id: 2,
        name: "Flyer",
        price: 3.00,
        isActive: true
    },
    {
        id: 3,
        name: "Poster",
        price: 60.00,
        isActive: false
    }
];

// Exercise A — Validate a product
function validateProduct(product) {
    if(!product){
        throw new Error("Product is required");
    }
    if(product.name.trim === " "){
        throw new Error("Product name cannot be empty.")
    }
    if(typeof product !== 'object' || product === null || Array.isArray(product)){
        throw new Error("product must be object.")
    }
    if(!Number.isFinite(product.price) || product.price <= 0){
        throw new Error("Product price must be a valid positive number");
    }
    if(typeof product.isActive !== "boolean"){
        throw new Error("Product status must be boolean")
    }
    return true;
}

const validProduct = {
    name: "Poster",
    price: 1000,
    isActive: true
};

try{
    console.log(validateProduct(validProduct));
}catch (error) {
    console.log(error.message);
}


// Exercise B — Validate quotation quantity
function validateQuantity(quantity) {
    if(typeof quantity !== "number"){
        throw new Error("Quantity must be number.")
    }
    if(!Number.isInteger(quantity)){
        throw new Error("Quantity must be whole number.")
    }
    if(quantity <= 0){
        throw new Error("Quantity must be great than zero")
    }
    return true;
}

try {
    // validateQuantity(0);
    // validateQuantity(-10);
    // validateQuantity(10.5);
    // validateQuantity("200");
    console.log(validateQuantity(20));
    console.log(validateQuantity(100));
}catch(error){
    console.log(error.message);
}

// Exercise C — Calculate quotation total safely
const quotationItems = [
    {
        productName: "Business Card",
        quantity: 200,
        unitPrice: 5
    },
    {
        productName: "Flyer",
        quantity: 500,
        unitPrice: 3
    },
    {
        productName: "Poster",
        quantity: 20,
        unitPrice: 0
    }
];


function calculateQuotationTotal(quotationItems) {
    
    if(!Array.isArray(quotationItems) || quotationItems.length === 0){
        throw new Error("Input must be non-empty array of quotation items")
    }

    for (const item of quotationItems) {
        // Ensure item is a valid object
        if (!item || typeof item !== "object") {
            throw new Error("Each quotation item must be an object.");
        }

        // Rule 2: Valid positive integer quantity
        if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
            throw new Error(`Invalid quantity for "${item.productName || "item"}". Quantity must be a positive integer.`);
        }

        // Rule 3: Finite positive unit price
        if (typeof item.unitPrice !== "number" || !Number.isFinite(item.unitPrice) || item.unitPrice <= 0) {
            throw new Error(`Invalid unit price for "${item.productName || "item"}". Unit price must be a finite positive number.`);
        }
    }

    // Rules 4 & 5: Calculate subtotals and return the final sum
    return quotationItems.reduce((total, item) => {
        const subtotal = item.quantity * item.unitPrice;
        return total + subtotal;
    }, 0);
}


console.log(calculateQuotationTotal(quotationItems))

// Exercise D — Handle quotation errors

try {
    const total = calculateQuotationTotal(quotationItems);

    console.log(`Quotation total: Rs. ${total}`);
} catch (error) {
    console.log(`Quotation failed: ${error.message}`);
} finally {
    console.log("Quotation calculation finished");
}