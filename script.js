const products = [
    {
        id: 1,
        name: "Arduino Uno R3",
        price: 450,
        category: "arduino",
        description:
            "Popular microcontroller board for electronics and robotics projects.",
        stock: 20,
        icon: "🔌"
    },

    {
        id: 2,
        name: "ESP32 Development Board",
        price: 350,
        category: "boards",
        description:
            "WiFi and Bluetooth development board for IoT projects.",
        stock: 15,
        icon: "📡"
    },

    {
        id: 3,
        name: "Raspberry Pi",
        price: 3200,
        category: "boards",
        description:
            "Compact single-board computer for programming and electronics.",
        stock: 8,
        icon: "💻"
    },

    {
        id: 4,
        name: "Breadboard 830 Points",
        price: 120,
        category: "accessories",
        description:
            "Reusable solderless breadboard for creating electronic circuits.",
        stock: 35,
        icon: "🔲"
    },

    {
        id: 5,
        name: "Jumper Wires",
        price: 90,
        category: "accessories",
        description:
            "Male-to-male jumper wires for breadboard and Arduino projects.",
        stock: 50,
        icon: "🔗"
    },

    {
        id: 6,
        name: "Ultrasonic Sensor HC-SR04",
        price: 85,
        category: "accessories",
        description:
            "Distance measuring sensor commonly used in Arduino robotics.",
        stock: 25,
        icon: "📶"
    },

    {
        id: 7,
        name: "Arduino Nano",
        price: 280,
        category: "arduino",
        description:
            "Compact Arduino-compatible development board.",
        stock: 18,
        icon: "⚙️"
    },

    {
        id: 8,
        name: "LED Electronics Kit",
        price: 150,
        category: "accessories",
        description:
            "Assorted LEDs and basic components for beginner projects.",
        stock: 30,
        icon: "💡"
    }
];

let cart = [];

const productsContainer =
    document.getElementById("productsContainer");

const searchInput =
    document.getElementById("searchInput");

const cartPanel =
    document.getElementById("cartPanel");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const cartTotal =
    document.getElementById("cartTotal");

function displayProducts(productList) {

    productsContainer.innerHTML = "";

    if (productList.length === 0) {

        productsContainer.innerHTML =
            "<p>No products found.</p>";

        return;
    }

    productList.forEach(product => {

        const card =
            document.createElement("div");

        card.className =
            "product-card";

        card.innerHTML = `

            <div class="product-image">
                ${product.icon}
            </div>

            <div class="product-info">

                <h3>
                    ${product.name}
                </h3>

                <p>
                    ${product.description}
                </p>

                <span class="price">
                    ₱${product.price.toLocaleString()}
                </span>

                <span class="stock">
                    ${product.stock} stocks available
                </span>

                <button
                    onclick="addToCart(${product.id})"
                >
                    Add to Cart
                </button>

            </div>
        `;

        productsContainer.appendChild(card);

    });

}

function addToCart(id) {

    const product =
        products.find(
            item => item.id === id
        );

    const existingProduct =
        cart.find(
            item => item.id === id
        );

    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

    cartPanel.classList.add("active");

}

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    let totalItems = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

    }

    cart.forEach(item => {

        total +=
            item.price * item.quantity;

        totalItems += item.quantity;

        const itemElement =
            document.createElement("div");

        itemElement.className =
            "cart-item";

        itemElement.innerHTML = `

            <h4>
                ${item.name}
            </h4>

            <p>
                ₱${item.price.toLocaleString()}
                ×
                ${item.quantity}
            </p>

            <div class="cart-actions">

                <button
                    onclick="changeQuantity(
                        ${item.id},
                        -1
                    )"
                >
                    -
                </button>

                <button
                    onclick="changeQuantity(
                        ${item.id},
                        1
                    )"
                >
                    +
                </button>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(
                        ${item.id}
                    )"
                >
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(
            itemElement
        );

    });

    cartCount.textContent =
        totalItems;

    cartTotal.textContent =
        total.toLocaleString();

}

function changeQuantity(
    id,
    amount
) {

    const product =
        cart.find(
            item => item.id === id
        );

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {

        removeFromCart(id);

        return;

    }

    updateCart();

}

function removeFromCart(id) {

    cart =
        cart.filter(
            item => item.id !== id
        );

    updateCart();

}

function filterProducts(category) {

    if (category === "all") {

        displayProducts(products);

        return;

    }

    const filtered =
        products.filter(
            product =>
                product.category === category
        );

    displayProducts(filtered);

}

searchInput.addEventListener(
    "input",
    function () {

        const keyword =
            searchInput.value
                .toLowerCase();

        const filtered =
            products.filter(product =>

                product.name
                    .toLowerCase()
                    .includes(keyword)

                ||

                product.description
                    .toLowerCase()
                    .includes(keyword)

            );

        displayProducts(filtered);

    }
);

document
    .getElementById("cartBtn")
    .addEventListener(
        "click",
        function () {

            cartPanel
                .classList
                .add("active");

        }
    );

document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        function () {

            cartPanel
                .classList
                .remove("active");

        }
    );

function openCheckout() {

    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;
    }

    document
        .getElementById(
            "checkoutModal"
        )
        .classList
        .add("active");

}

function closeCheckout() {

    document
        .getElementById(
            "checkoutModal"
        )
        .classList
        .remove("active");

}

function placeOrder() {

    const name =
        document
            .getElementById(
                "customerName"
            )
            .value
            .trim();

    const address =
        document
            .getElementById(
                "customerAddress"
            )
            .value
            .trim();

    const phone =
        document
            .getElementById(
                "customerPhone"
            )
            .value
            .trim();

    const payment =
        document
            .getElementById(
                "paymentMethod"
            )
            .value;

    if (
        name === "" ||
        address === "" ||
        phone === "" ||
        payment === ""
    ) {

        alert(
            "Please complete all checkout information."
        );

        return;

    }

    alert(
        "Order successfully placed!\n\n" +
        "Thank you, " +
        name +
        "!"
    );

    cart = [];

    updateCart();

    closeCheckout();

    cartPanel
        .classList
        .remove("active");

}

function scrollToProducts() {

    productsContainer
        .scrollIntoView({
            behavior: "smooth"
        });

}

displayProducts(products);

updateCart();