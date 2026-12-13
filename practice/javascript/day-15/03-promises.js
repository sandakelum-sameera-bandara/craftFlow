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