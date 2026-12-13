function validatePrice(price){
    if(!Number.isFinite(price) || price <= 0){
        throw new Error("Price must be a valid positive number");
    }
    return true
}

function validateQuantity(quantity){
    if(typeof quantity !== "number"){
        throw new Error("Quantity must be number.");
    }
    if(!Number.isInteger(quantity)){
        throw new Error("Quantity must be whole number.");
    }
    if(quantity <= 0){
        throw new Error("Quantity must be greater than zero.")
    }
}

function validateProductName(name){

}