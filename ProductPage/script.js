let products = [
    {name: "Samsung Mobile", category: "Mobile", price: 15000, rating: 4.5},
    {name: "HP Laptop", category: "Laptop", price: 45000, rating: 4.2},
    {name: "Boat Headphone", category: "Headphone", price: 2000, rating: 4.7},
    {name: "iPhone", category: "Mobile", price: 60000, rating: 4.8},
    {name: "Dell Laptop", category: "Laptop", price: 50000, rating: 4.3},
    {name: "Sony Headphone", category: "Headphone", price: 3000, rating: 4.1}
];

function filterProducts() {
    let category = document.getElementById("category").value;
    let price = document.getElementById("price").value;
    let sort = document.getElementById("sort").value;

    let result = products.filter(function(p) {
        return (category === "All" || p.category === category)
        && (price === "" || p.price <= Number(price));
    });

    if (sort === "high") {
        result.sort((a, b) => b.rating - a.rating);
    }

    if (sort === "low") {
        result.sort((a, b) => a.rating - b.rating);
    }

    let output = document.getElementById("products");
    output.innerHTML = "";

    result.forEach(function(p) {
        output.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Category: ${p.category}</p>
                <p>Price: ₹${p.price}</p>
                <p>Rating: ${p.rating}</p>
            </div>
        `;
    });

    if (result.length === 0) {
        output.innerHTML = "<p>No products found!</p>";
    }
}

filterProducts();
