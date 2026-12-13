// Exercise A — Async function
async function apiConnection(){
    return "CraftFlow API connected";
}
apiConnection().then((message) => {
    console.log(message)
})

// Exercise B — Await
function getProducts() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const products = [
                "Business Card",
                "Flyer",
                "Poster"
            ];

            resolve(products);
        }, 2000);
    });
}
async function displayProducts(){
    const allProducts = await getProducts();
    console.log(allProducts);
}

displayProducts()



// Exercise C — Error handling
function getProducts(productId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (productId === 1){
                resolve({id: 1, name: "Business Card", price: 5.50});
            } else {
                reject(new Error("Product not found."));
            }
        }, 2000)
    })
}

async function displayProduct(){
    try{
        const product = await getProducts(1);
        console.log(product);
    } catch (error){
        console.log(error.message);
    }
};

displayProduct();



// Exercise D — Quotation calculation
function getProduct(productId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const products = [
                {id: 1, name: "Business Card", price: 5},
                {id: 2, name: "Flyer", price: 3}
            ];
            const product = products.find((item) => {
                return item.id === productId
            });
            if(product){
                resolve(product);
            } else {
                reject(new Error("Product not found."))
            }
        }, 1000)
    })
}

async function calculateQuotation(productId, quantity){
    try {
        const product = await getProduct(productId)
        const total = product.price * quantity;
        return{
            productName: product.name,
            quantity: quantity,
            unitPrice: product.price,
            total: total
        };
    } catch (error) {
        console.log(`Quotation failes: ${error.message}`);
        throw error;
    }
};

async function displayQuotation(){
    try {
        const quotation = await calculateQuotation(1, 200);
        console.log(quotation);
    } catch (error) {
        console.log("Unable to display quotation.")
    }
}
displayQuotation()

// Exercise D correct complete code

/* function getProduct(productId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const products = [
                { id: 1, name: "Business Card", price: 5 },
                { id: 2, name: "Flyer", price: 3 }
            ];

            const product = products.find(
                (item) => item.id === productId
            );

            if (product) {
                resolve(product);
            } else {
                reject(new Error("Product not found."));
            }
        }, 1000);
    });
}

async function calculateQuotation(productId, quantity) {
    try {
        if (!Number.isInteger(quantity) || quantity <= 0) {
            throw new Error("Quantity must be a positive integer.");
        }

        const product = await getProduct(productId);

        const total = product.price * quantity;

        return {
            productName: product.name,
            quantity: quantity,
            unitPrice: product.price,
            total: total
        };

    } catch (error) {
        console.log(`Quotation failed: ${error.message}`);
        throw error;
    }
}

async function displayQuotation() {
    try {
        const quotation = await calculateQuotation(1, 200);
        console.log(quotation);

    } catch (error) {
        console.log("Unable to display quotation.");
        console.log(error.message);
    }
}

displayQuotation();
 */