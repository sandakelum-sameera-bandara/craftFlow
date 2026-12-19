
function calculateDiscount(price: number, discountPersentage: number) {
    return price - (price * (discountPersentage/100))
}
export default calculateDiscount;
const discountedPrice = calculateDiscount(1000, 10)
console.log(discountedPrice)


type Product = {
  id: number;
  name: string;
  price: number;
  isActive: boolean;
};


function isProductAvailable(product: Product): boolean{

    return product.isActive;

}
const sampleProduct: Product = { id: 1, name: "Business Card", price: 1000, isActive: true };
console.log(isProductAvailable(sampleProduct))


function getProductName(product: Product): string {
    return product.name;
}
console.log(getProductName(sampleProduct))

