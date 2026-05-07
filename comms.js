const products = [
    { id: 1, name: "Apple 🍎", price: 30 },
    { id: 2, name: "Banana 🍌", price: 20 },
    { id: 3, name: "Grapes 🍇", price: 50 },
    { id: 4, name: "Pineapple 🍍", price: 60 },
    { id: 5, name: "Watermelon 🍉", price: 80 },
    { id: 6, name: "Mango 🥭", price: 40 }
];

let cart = [];

function displayProducts() {
    const productList = document.getElementById("productList");
    productList.innerHTML = "";

    products.forEach(p => {
        const inCart = cart.find(item => item.id === p.id);

        productList.innerHTML += `
            <div class="product">
                <h3>${p.name}</h3>
                <p>Price: ₱${p.price}</p>
                <button 
                    onclick="addToCart(${p.id})"
                    ${inCart ? "class='disabled' disabled" : ""}
                >
                    ${inCart ? "Already in Cart" : "Add to Cart"}
                </button>
            </div>
        `;
    });
}


function addToCart(id) {
    const product = products.find(p => p.id === id);

    cart.push({
        ...product,
        quantity: 1
    });

    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");
    const cartCount = document.getElementById("cartCount");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Cart is empty</p>";
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div>
                <b>${item.name}</b><br>
                ₱${item.price} x ${item.quantity} = ₱${subtotal}<br>

                <button onclick="increaseQty(${item.id})">+</button>
                <button onclick="decreaseQty(${item.id})">-</button>
                <button onclick="removeItem(${item.id})">Remove</button>
                <hr>
            </div>
        `;
    });

    cartTotal.textContent = total;
    cartCount.textContent = count;

    displayProducts();
}


function increaseQty(id) {
    const item = cart.find(i => i.id === id);
    item.quantity++;
    updateCart();
}


function decreaseQty(id) {
    const item = cart.find(i => i.id === id);

    if (item.quantity > 1) {
        item.quantity--;
    } else {
        removeItem(id);
    }

    updateCart();
}


function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}


function clearCart() {
    cart = [];
    updateCart();
}

displayProducts();
updateCart();