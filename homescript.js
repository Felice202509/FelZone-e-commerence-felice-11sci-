// products is the product list
const products = [
    { id: 1, name: "5th Album 'HAPPY BURSTDAY' [LP]", price: 350.000 },
    { id: 2, name: "5th Album 'HAPPY BURSTDAY' (Set)", price: 750.000 },
    { id: 3, name: "5th Album ‘HAPPY BURSTDAY’ KiT Ver. (Set)", price: 600.000 },
    { id: 4, name: "5th Album ‘HAPPY BURSTDAY’ Weverse ver.", price: 350.000 },
    { id: 5, name: "HOSHI X WOOZI 1st Single Album ‘BEAM’ (Set)", price: 550.000 },
    { id: 6, name: "HOSHI X WOOZI 1st Single Album ‘BEAM’ (Random)", price: 300.000 },
    { id: 7, name: "HOSHI X WOOZI 1st Single Album ‘BEAM’ Weverse ver.", price: 350.000 },
    { id: 8, name: "HOSHI X WOOZI 1st Single Album ‘BEAM’ KiT Ver.", price: 400.000 },
];

// Load saved cart from localStorage or start with an empty cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

// Adding event listeners to all "add-to-cart" buttons
document.querySelectorAll(".add-to-cart").forEach((button, index) => {
    button.addEventListener("click", () => {
        const product = products[index]; // Use a more specific variable name here
        // Check if the product is already in the cart
        let existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.quantity += 1; // Increase quantity if already in cart
        } else {
            cart.push({ ...product, quantity: 1 }); // Add new product to cart
        }
        // Save updated cart to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));
        updateCartCount();
        // Notify user that the product was added to the cart
        alert(`${product.name} added to cart`); // Use backticks for string interpolation
    });
});

// Update cart count display
function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}