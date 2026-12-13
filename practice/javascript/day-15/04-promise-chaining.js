// Exercise A:
Promise.resolve(500)
    .then((value) => {
        return (value * 2) + 250;
    })
    .then((finalValue) => {
        console.log(finalValue);
    });

// Exercise B:
Promise.reject(new Error("Quotation expired."))
    .catch((error) => {
        console.log(error.message);
    });

// Exercise C:
Promise.resolve()
    .then((product) => {
        setTimeout(() => {
            if(productId === 1){
                resolve({
                    id: 1,
                    name: "Business Card"
                });
            }else{
                reject(new Error("Product not found."))
            }
        }, 2000)
    })


// corrected complete exercise c

/* function getProduct(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productId === 1) {
                resolve({
                    id: 1,
                    name: "Business Card"
                });
            } else {
                reject(new Error("Product not found."));
            }
        }, 2000);
    });
}

getProduct(1)
    .then((product) => {
        console.log(product);
    })
    .catch((error) => {
        console.log(error.message);
    })
    .finally(() => {
        console.log("Product request completed");
    }); */


// ========================================
// Exercise D — CraftFlow Promise chaining
// ========================================

/* const products = [
    {
        id: 1,
        name: "Business Card",
        price: 5
    },
    {
        id: 2,
        name: "Flyer",
        price: 3
    }
];

// Step 1: Retrieve product
function getProduct(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = products.find((item) => {
                return item.id === productId;
            });

            if (product) {
                resolve(product);
            } else {
                reject(new Error("Product not found"));
            }
        }, 1000);
    });
}

// Step 2: Retrieve product price
function getProductPrice(product) {
    return Promise.resolve(product.price);
}

// Step 3: Create quotation using Promise chaining
function createQuotation(productId) {
    return getProduct(productId)
        .then((product) => {
            console.log(`Product: ${product.name}`);

            return getProductPrice(product);
        })
        .then((price) => {
            console.log(`Unit price: Rs. ${price}`);

            const total = price * 20;

            return total;
        })
        .then((total) => {
            console.log(`Quotation total: Rs. ${total}`);

            return total;
        })
        .catch((error) => {
            console.log(`Quotation failed: ${error.message}`);
            throw error;
        })
        .finally(() => {
            console.log("Quotation processing completed");
        });
}

// Step 4: Test the quotation
createQuotation(1)
    .catch((error) => {
        console.log("Unable to create quotation");
    }); */