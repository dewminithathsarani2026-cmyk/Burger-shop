// Urban Bites Products
const products = [
    // --- BURGERS ---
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
        id: 108,
        name: "Triple Stack Melt",
        category: "burgers",
        description: "Triple beef patties, triple melted cheddar, smoked bacon & black pepper glaze.",
        price: 2850,
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600"
    },
    {
        id: 109,
        name: "Mushroom Swiss Luxe",
        category: "burgers",
        description: "Juicy beef patty, sautéed garlic mushrooms, melted Swiss cheese & herb aioli.",
        price: 2250,
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600"
    },
    {
        id: 110,
        name: "BBQ Pulled Brisket Burger",
        category: "burgers",
        description: "Slow-cooked smoky pulled brisket, tangy BBQ sauce, red onion & brioche bun.",
        price: 2600,
        image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600"
    },

    // --- SIDES ---
    {
        id: 104,
        name: "Truffle Parmesan Fries",
        category: "sides",
        description: "Hand-cut skin-on fries tossed in white truffle oil & aged parmesan.",
        price: 950,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600"
    },
    {
        id: 111,
        name: "Loaded Chili Cheese Fries",
        category: "sides",
        description: "Crispy golden fries topped with beef chili, warm cheese sauce & scallions.",
        price: 1250,
        image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600"
    },
    {
        id: 112,
        name: "Crispy Onion Rings",
        category: "sides",
        description: "Beer-battered thick onion rings served with smoky garlic dip.",
        price: 850,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=600"
    },
    {
        id: 113,
        name: "Spicy Buffalo Wings (6 pcs)",
        category: "sides",
        description: "Crispy chicken wings glazed in fiery buffalo sauce with cool ranch dip.",
        price: 1550,
        image: "https://images.unsplash.com/photo-1608039755401-742074f0548d?w=600"
    },

    // --- GREENS ---
    {
        id: 105,
        name: "Charred Avocado Greens",
        category: "greens",
        description: "Baby kale, grilled avocado, cherry tomatoes & roasted lemon vinaigrette.",
        price: 1350,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600"
    },
    {
        id: 114,
        name: "Crispy Chicken Caesar Bowl",
        category: "greens",
        description: "Romaine lettuce, grilled & crispy chicken strips, parmesan shavings & croutons.",
        price: 1490,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600"
    },

    // --- DRINKS ---
    {
        id: 106,
        name: "Salted Caramel Shake",
        category: "drinks",
        description: "Thick artisanal vanilla bean milkshake swirled with house salted caramel.",
        price: 1100,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600"
    },
    {
        id: 115,
        name: "Oreo Cookies & Cream Shake",
        category: "drinks",
        description: "Chilled creamy milkshake blended with crushed chocolate sandwich cookies.",
        price: 1150,
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600"
    },
    {
        id: 116,
        name: "Fresh Lime & Mint Cooler",
        category: "drinks",
        description: "Zesty fresh lime, muddled garden mint leaves & sparkling soda over ice.",
        price: 650,
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600"
    },

    // --- SWEETS ---
    {
        id: 107,
        name: "Dark Chocolate Skillet",
        category: "sweets",
        description: "Warm dark chocolate fudge brownie topped with smoked sea salt.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    },
    {
        id: 117,
        name: "Caramel Churro Bites",
        category: "sweets",
        description: "Cinnamon-sugar dusted churro bites served with warm dulce de leche dip.",
        price: 990,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600"
    }
];

let cart = [];
let currentCategory = "all";
let currentSearch = "";

// Display Menu Items (Combined Category + Search Filter)
function displayProducts() {
    const container = document.getElementById("burgerContainer");
    container.innerHTML = "";

    const filtered = products.filter(item => {
        const matchesCategory = currentCategory === "all" || item.category === currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(currentSearch) || 
                              item.description.toLowerCase().includes(currentSearch);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <p>No menu items matched "${currentSearch}". Try another keyword!</p>
            </div>
        `;
        return;
    }

    filtered.forEach(item => {
        container.innerHTML += `
            <div class="burger-card">
                <img src="${item.image}" alt="${item.name}">
                <div class="card-body">
                    <div>
                        <span class="badge" style="margin-bottom: 8px;">${item.category}</span>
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
    currentCategory = category;
    document.querySelectorAll(".cat-item").forEach(btn => btn.classList.remove("active"));
    element.classList.add("active");
    displayProducts();
    document.getElementById("provisions").scrollIntoView({ behavior: "smooth" });
}

// Handle Search Input
function handleSearch() {
    const input = document.getElementById("searchInput");
    const clearBtn = document.getElementById("clearSearchBtn");
    currentSearch = input.value.trim().toLowerCase();

    clearBtn.style.display = currentSearch.length > 0 ? "block" : "none";
    displayProducts();
}

// Clear Search Input
function clearSearch() {
    const input = document.getElementById("searchInput");
    input.value = "";
    currentSearch = "";
    document.getElementById("clearSearchBtn").style.display = "none";
    displayProducts();
}

// Focus Search Bar from Navbar 🔍 icon
function focusSearch() {
    const section = document.getElementById("provisions");
    const input = document.getElementById("searchInput");
    section.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => input.focus(), 400);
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

// Increase or Decrease Item Quantity
function changeQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;

    item.quantity += delta;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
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
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>Rs. ${(item.price * item.quantity).toLocaleString()}</p>
                </div>
                <div class="cart-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">−</button>
                    <span class="qty-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-btn" onclick="removeItem(${item.id})" title="Remove Item">🗑️</button>
                </div>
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