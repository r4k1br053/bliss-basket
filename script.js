
// Create an empty cart
let cart = [];

// Select buttons and cart elements
let buttons = document.querySelectorAll(".add-button");
let cartItems = document.getElementById("cartItems");
let cartTotal = document.getElementById("cartTotal");

// Add flowers to cart
buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));

        cart.push({
            name: name,
            price: price
        });

        updateCart();

    });

});

// Update cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(flower, index) {

        total = total + flower.price;

        let item = document.createElement("div");

        item.className = "cart-row";

        item.textContent = flower.name + " - ৳" + flower.price;

        let removeButton = document.createElement("button");

        removeButton.textContent = "Remove";
        removeButton.className = "remove-button";

        removeButton.addEventListener("click", function() {

            cart.splice(index, 1);

            updateCart();

        });

        item.appendChild(removeButton);

        cartItems.appendChild(item);

    });

    if (cart.length === 0) {
        cartItems.textContent = "Your basket is empty.";
    }

    cartTotal.textContent = "৳" + total;

}

// Place order
let orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        document.getElementById("message").textContent =
            "Please add flowers first.";

        return;

    }

    let name = document.getElementById("customerName").value;

    document.getElementById("message").textContent =
        "Thank you " + name + "! Your order is confirmed.";

    cart = [];

    updateCart();

    orderForm.reset();

});
