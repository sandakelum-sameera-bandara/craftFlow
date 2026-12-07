const product = {
    id: "P001",
    name: "Business Card",
    category: "Printing",
    price: 2500,
    isActive: true,
    minimumQuantity: 100
}

console.log(product.name);

console.log(product.category);

product.price = 3000;

product.description = "kjhaskas kjhsdafuewn sauiyiwe skhaihs";

product.quantityAvailable = true;
console.log(product);

delete product.quantityAvailable;
console.log(product);

