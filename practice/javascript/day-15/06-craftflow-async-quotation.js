const products = [
    {
        id: 1,
        name: "Business Card",
        price: 5,
        isActive: true
    },
    {
        id: 2,
        name: "Flyer",
        price: 3,
        isActive: true
    },
    {
        id: 3,
        name: "Poster",
        price: 60,
        isActive: false
    }
];

function getProductById(productId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const product = products.find((item) => {
                return item.id === productId
            });
            if(product){
                resolve(product)
            } else {
                reject(new Error("Product not found."))
            }
        }, 1000);
    })
}

function validateQuantity(quantity){
    if (!Number.isInteger(quantity) || quantity <= 0){
        throw new Error("Quantity must be positive interger");
    }
}


async function createQuotation(productId, quantity){
    try{
        const product = await getProductById(productId)
        const total = product.price * quantity;
        return(
            product.isActive === true &&
            validateQuantity(quantity) &&
            {     
                productName: product.name,
                quantity: quantity,
                unitPrice: product.price,
                total: total
            }
        )
    } catch (error) {
        console.log(`Quotation failed: ${error.message}`);
        throw error;
    }
}

async function displayQuotation(){
    try {
        // const quotation = await createQuotation(999, 100);
        // const quotation = await createQuotation(3, 100);
        // const quotation = await createQuotation(1, 0);
        // const quotation = await createQuotation(1, 10.5);

        console.log(quotation);
    } catch (error){
        console.log("Unable to display quotation")
    }
}
displayQuotation()


/* Correct one:

async function createQuotation(productId, quantity) {
    try {
        // Step 1: Retrieve the product
        const product = await getProductById(productId);

        // Step 2: Check product availability
        if (!product.isActive) {
            throw new Error("Product is inactive");
        }

        // Step 3: Validate quantity
        validateQuantity(quantity);

        // Step 4: Calculate total
        const total = product.price * quantity;

        // Step 5: Return quotation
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
        const quotation = await createQuotation(1, 200);

        console.log(quotation);

    } catch (error) {
        console.log("Unable to display quotation");
        console.log(error.message);
    }
}

displayQuotation();
 */