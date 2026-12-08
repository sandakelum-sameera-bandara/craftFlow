const products = [
    {
        id: "P001",
        name: "Business Card",
        category: "Printing",
        price: 2500,
        minimumQuantity: 100,
        isActive: true
    },
    {
        id: "P002",
        name: "Flyer",
        category: "Printing",
        price: 1500,
        minimumQuantity: 500,
        isActive: true
    },
    {
        id: "P003",
        name: "Poster",
        category: "Printing",
        price: 3000,
        minimumQuantity: 50,
        isActive: false
    },
    {
        id: "P004",
        name: "Logo Design",
        category: "Designing",
        price: 5000,
        minimumQuantity: 1,
        isActive: true
    },
    {
        id: "P005",
        name: "Banner",
        category: "Advertising",
        price: 4500,
        minimumQuantity: 1,
        isActive: true
    }
];

function displayProducts(products){
    products.forEach((product) => {
        console.log(product.id, product.name, product.price, product.isActive); 
    });
}
displayProducts(products);

function findProductById(products, productId){
    const selectedProduct = products.find((product) => {
        return product.id  === productId;
    });
    return selectedProduct;
}
console.log(findProductById(products, "P002"));
console.log(findProductById(products, "P005"));
console.log(findProductById(products, "P969"));

function getActiveProducts(products){
    const activeProducts = products.filter((product) => {
        return product.isActive === true;
    });
    return activeProducts
};
console.log(getActiveProducts(products));

function getProductsByCategory(products, category) {
    const selectedProduct = products.find((product) => {
        return product.category === category;
    });
    return selectedProduct
}
console.log(getProductsByCategory(products, "Printing"));
console.log(getProductsByCategory(products, "Designing"));
console.log(getProductsByCategory(products, "Advertising"));
console.log(getProductsByCategory(products, "Photo Frames"));

function updateProductPrice(products, productId, newPrice) {
  if (typeof newPrice !== 'number' || !Number.isFinite(newPrice) || newPrice < 0) {
    return "the new price is invalid";
  }

  const product = products.find((item) => item.id === productId);

  if (!product) {
    return "product does not exist";
  }

  product.price = newPrice;
  return "update succeeds";
}

console.log(updateProductPrice(products, "P999", -2000))

function getProductNames(products) {
    const names = products.map((product) => {
        return product.name;
    });
    return names;
};
console.log(getProductNames(products));

function calculateCategoryProductCount(products) {

}