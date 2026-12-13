const customer = {
    name: "Sameera",
    email: "customer@gmail.com"
};

// Challenge A — Validate customer information
/* 
- Customer must be an object.
- Name must be a non-empty string.
- Email must be a string.
- Email must pass your basic email-format check.
- Throw a descriptive error if validation fails.
- Return true when valid.
 */

function validateCustomer(customer) {
    if(!customer || typeof customer === "object"){
        throw new Error("Customer must be an object")
    }
    if(typeof customer.name !== "string" || customer.name.trim === ""){
        throw new Error("Name must be a non-empty string.")
    }
    if (typeof customer.email !== "string" || email.trim() === ""){
        throw new Error("Customer email must be a string.")
    }
    if (typeof email !== "string" || email.trim() === "") {
        throw new Error("Email is required.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
        throw new Error("Email must pass the basic email-format check.");
    }

    return email.trim();
}

try {
  const validEmail = validateEmail("user@example.com");
  console.log("Valid email:", validEmail);
} catch (error) {
  console.error("Validation failed:", error.message);
}


// Challenge B — Validate order items
const orderItems = [
    {
        productId: 1,
        quantity: 200
    },
    {
        productId: 2,
        quantity: 500
    }
];

function validateOrderItems(orderItems) {
    if (!Array.isArray(quotationItems) || quotationItems.length === 0){
        throw new Error("Input must be non-empty array of quotation items")
    }

    for (const item of orderItems){
        if (!item || typeof item !== "object"){
            throw new Error("Item must be an object");
        }
        if (!Number.isInteger(item.productId) || item.productId <= 0 ){
            throw new Error("Product Id must be a positive integer.")
        }
        if (!Number.isInteger(item.quantity) || item.quantity <= 0 ){
            throw new Error("Quantity must be a positive integer.")
        }
        return true;
    }

}


// Challenge C — Validate product availability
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

function checkProductAvailability(products, productId) {
    for (const product of products){
        if (product.productId !== productId){
            throw new Error("Product does not exist.")
        }
        if (!product.isActive){
            throw new Error(`${product.name} is inActive.`)
        }
    }
    return products.find((product) => {
        if(product.productId === productId){
            return product.name
        }
    })
    
}

console.log(checkProductAvailability(products, 1));
console.log(checkProductAvailability(products, 3));
console.log(checkProductAvailability(products, 999));


// Challenge D — Process the order
function processOrder(customer, orderItems, products) {

}


