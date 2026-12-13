// Exercise A: Create a TypeError and handle it.
try{
    const product = null;

    console.log(product.name);    
} catch (error){
    console.log("An error occured")
}


// Exercise B: Print error.name and error.message.
try{
    const product = null;

    console.log(product.name);    
} catch (error){
    console.log(error.name);
    console.log(error.message);
}

// Exercise C: Add a finally block.
try{
    console.log("processing quotation");
    const product = null;

    console.log(product.name);    
} catch (error){
    console.log(error.message);
}finally{
    console.log("Quotation processing finished")
}

// Exercise D: Create a program that tries to access a property of a valid product object and then a null value. Handle both cases correctly.
try{
    const product = null;

    console.log(product.name);    
} catch (error){
    if(error instanceof TypeError){
        console.log("Invalid operaion on a value.");
    }else{
        console.log("Unexpected error");
    }
}

// Exercise E: Explain why this code does not produce a caught error:
try {
    const result = 10 / 0;
    console.log(result);
} catch (error) {
    console.log("Error found");
}
