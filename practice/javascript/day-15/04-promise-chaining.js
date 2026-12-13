// Exercise A:
Promise.resolve(500)
    .then((value) => {
        return (value * 2) + 250;
    })
    .then((finalValue) => {
        console.log(finalValue);
    });

// Exercise B:
Promise.reject(new Error("Quotation expired."))
    .catch((error) => {
        console.log(error.message);
    });