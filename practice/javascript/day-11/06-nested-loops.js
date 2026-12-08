const products2 = [
    {
        name: "Business Card",
        options: ["Single Side", "Double Side", "Matte"]
    },
    {
        name: "Flyer",
        options: ["A4", "A5", "A6"]
    },
    {
        name: "Poster",
        options: ["150 GSM", "250 GSM", "350 GSM"]
    }
];

for (const product of products2){
    console.log(`Product: ${product.name}`);
    for (const option of (product.options)){
        console.log(`- ${option}`);
    }
}