const appName = "CraftFlow";

function apps (){
    console.log(appName);
}
apps ()


// function calculateQuotation(){
//     const subtotal = 2500;
//     return subtotal;
// }

// console.log(subtotal);
// // ReferenceError: subtotal is not defined

// if(true){
//     let business = "CraftFlow";
//     var total = 500;
// }

// console.log(business);
// console.log(total);
// // ReferenceError: business is not defined


const productName = "Business Card";

function displayName (){
    const productName = "Flyer"
    return productName;
}
console.log(productName);

const company = "CraftFlow";

function displayCompany(){
    const category = "Printing";

    function displayCategory(){
        const product = "Business Card";

        console.log(company);
        console.log(category);
        console.log(product);
    }
    displayCategory();
}
displayCompany();