// A. Successful Promise
function checkCustomerLogin(){
    return new Promise((resolve, reject) => {
        const isLogin = true
        if(isLogin){
            resolve("Customer authenticated");
        }else{
            reject(new Error("Authenticaion failed"));
        }
    })
}

// correction add
checkCustomerLogin()
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error.message);
    });

// B. Product Promise
function getProductById(productId){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if(productId === 1){
                resolve({
                    id: 1,
                    name: "Business Card"
                });
            }else{
                reject(new Error("Product not found."))
            }
        }, 1000)
    })
}

getProductById(1).then((product) => {
    console.log(product)
})

getProductById(999).catch((error) => {
    console.log(error.message);
})

function calculateQuotation(items){
    
}


//Corrected complete file

/* function checkCustomerLogin() {
    return new Promise((resolve, reject) => {
        const isLogin = true;

        if (isLogin) {
            resolve("Customer authenticated");
        } else {
            reject(new Error("Authentication failed"));
        }
    });
}

function getProductById(productId) {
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
        }, 1000);
    });
}

function calculateQuotation(items) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(items) || items.length === 0) {
            reject(new Error("Quotation items must not be empty."));
            return;
        }

        const isValid = items.every((item) => {
            return (
                Number.isInteger(item.quantity) &&
                item.quantity > 0 &&
                Number.isFinite(item.unitPrice) &&
                item.unitPrice > 0
            );
        });

        if (!isValid) {
            reject(new Error("Invalid quotation item."));
            return;
        }

        const total = items.reduce((sum, item) => {
            return sum + item.quantity * item.unitPrice;
        }, 0);

        resolve(total);
    });
}

// Test login
checkCustomerLogin()
    .then((message) => console.log(message))
    .catch((error) => console.log(error.message));

// Test product
getProductById(1)
    .then((product) => console.log(product))
    .catch((error) => console.log(error.message));

// Test quotation
const quotationItems = [
    { quantity: 200, unitPrice: 5 },
    { quantity: 100, unitPrice: 27 }
];

calculateQuotation(quotationItems)
    .then((total) => console.log("Quotation total:", total))
    .catch((error) => console.log(error.message));
 */