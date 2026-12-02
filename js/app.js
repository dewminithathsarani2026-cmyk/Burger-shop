// Urban Bites Products
const products = [
    {
        id: 101,
        name: "The Smoky Firecracker",
        category: "burgers",
        description: "Smoked beef patty, aged cheddar, pickled jalapeños & chipotle mayo.",
        price: 2450,
        image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600"
    },
    {
        id: 102,
        name: "Urban Street Smash",
        category: "burgers",
        description: "Double smashed beef patties, caramelized onions, American cheese & house sauce.",
        price: 2100,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
        id: 103,
        name: "Crispy Nashville Bird",
        category: "burgers",
        description: "Spicy buttermilk fried chicken, dill pickles, slaw & honey mustard.",
        price: 1950,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600"
    },
    {
        id: 104,
        name: "Truffle Parmesan Fries",
        category: "sides",
        description: "Hand-cut skin-on fries tossed in white truffle oil & aged parmesan.",
        price: 950,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 105,
        name: "Charred Avocado Greens",
        category: "greens",
        description: "Baby kale, grilled avocado, cherry tomatoes & roasted lemon vinaigrette.",
        price: 1350,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
    },
    {
        id: 106,
        name: "Salted Caramel Shake",
        category: "drinks",
        description: "Thick artisanal vanilla bean milkshake swirled with house salted caramel.",
        price: 1100,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    },
    {
        id: 107,
        name: "Dark Chocolate Skillet",
        category: "sweets",
        description: "Warm dark chocolate fudge brownie topped with smoked sea salt.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    }
];

let cart = [];

// Display Menu Items
function displayProducts(filter = "all") {
    const container = document.getElementById("burgerContainer");
    container.innerHTML = "";

    const filtered = filter === "all" 
        ? products 
        : products.filter(item => item.category === filter);

    filtered.forEach(item => {
        container.innerHTML += `
            <div class="burger-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-body">
                    <div>
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                    </div>
                    <div class="card-footer">
                        <span class="price">Rs. ${item.price.toLocaleString()}</span>
                        <button class="copper-btn small" onclick="addToCart(${item.id})">
                            ADD +
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Filter by Category Bar
function filterCategory(category, element) {
    document.querySelectorAll(".cat-item").forEach(btn => btn.classList.remove("active"));
    element.classList.add("active");
    displayProducts(category);
    document.getElementById("provisions").scrollIntoView({ behavior: "smooth" });
}

// Add To Cart
function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    toggleCart(true);
}

// Update Cart UI
function updateCart() {
    const cartItems = document.getElementById("cartItems");
    const cartCount = document.getElementById("cartCount");
    const cartTotal = document.getElementById("cartTotal");

    let total = 0;
    let count = 0;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your bag is currently empty.</p>';
    }

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h4>${item.name}</h4>
                    <p style="font-size: 13px; color: #9e9e9e;">
                        Rs. ${item.price.toLocaleString()} × ${item.quantity}
                    </p>
                </div>
                <button onclick="removeItem(${item.id})">Remove</button>
            </div>
        `;
    });

    cartCount.innerText = count;
    cartTotal.innerText = total.toLocaleString();
}

// Remove Item
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Toggle Cart Drawer
function toggleCart(forceOpen = false) {
    const panel = document.getElementById("cartPanel");
    if (forceOpen) {
        panel.classList.add("active");
    } else {
        panel.classList.toggle("active");
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// Scroll to Menu
function scrollToMenu() {
    document.getElementById("provisions").scrollIntoView({ behavior: "smooth" });
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert("Your bag is empty!");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const confirmOrder = confirm(`Confirm your URBAN BITES order?\nTotal: Rs. ${total.toLocaleString()}`);

    if (confirmOrder) {
        alert("Order confirmed! 🔥 Your URBAN BITES meal is being crafted.");
        cart = [];
        updateCart();
        toggleCart();
    }
}

// Newsletter
function subscribeNewsletter(e) {
    e.preventDefault();
    const email = document.getElementById("newsletterEmail").value;
    alert(`Welcome to the Urban Club! Updates will be sent to ${email}`);
    e.target.reset();
}

// Initialize
displayProducts();
updateCart();