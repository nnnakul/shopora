let cart = [];

const buttons = document.querySelectorAll(".add-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let card = button.closest(".product-card");

        let name = card.querySelector("h3").innerText;

        let priceText = card.querySelector(".price").innerText;

        let price = Number(priceText.replace(/[₹,]/g, ""));

        cart.push({
            name: name,
            price: price
        });

        updateCart();

        alert(name + " added to cart!");

    });

});


function updateCart() {

    let cartItems = document.getElementById("cart-items");

    let count = document.getElementById("cart-count");

    let total = document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach(function(item, index) {

        sum += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">

                <p>${item.name} - ₹${item.price.toLocaleString("en-IN")}</p>

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    count.innerText = cart.length;

    total.innerText = "Total: ₹" + sum.toLocaleString("en-IN");

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty!";
    }

}


function removeItem(index) {

    cart.splice(index, 1);

    updateCart();

}


document.getElementById("clear-cart").addEventListener("click", function() {

    cart = [];

    updateCart();

});


// Product Search

document.getElementById("searchBtn").addEventListener("click", searchProducts);

document.getElementById("searchInput").addEventListener("input", searchProducts);

function searchProducts() {

    let searchValue = document.getElementById("searchInput").value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    let visibleCount = 0;

    products.forEach(function(product) {

        let name = product.querySelector("h3").innerText.toLowerCase();

        if (name.includes(searchValue)) {

            product.style.display = "";

            visibleCount++;

        } else {

            product.style.display = "none";

        }

    });

    document.getElementById("no-results").style.display =
        visibleCount === 0 ? "block" : "none";

}