// Global Data Mock
const productsMock = {
    1: {
        id: 1,
        name: "Blushing Rose Bouquet",
        category: "Roses",
        price: 1299,
        originalPrice: 1599,
        rating: 4.8,
        reviewsCount: 124,
        description: "A breathtaking collection of hand-picked premium pink and white roses arranged beautifully with fresh eucalyptus greens. Perfect for expressing love, gratitude, or celebrating special moments.",
        images: [
            "https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=500&q=80",
            "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=500&q=80",
            "https://images.unsplash.com/photo-1596436889106-be35e843f974?auto=format&fit=crop&w=500&q=80"
        ],
        details: {
            "Flower Type": "Premium Pink and White Roses",
            "Occasion": "Anniversary, Birthday, Love & Romance",
            "Delivery Options": "Same-day delivery available",
            "Packaging": "Premium eco-friendly gold foil wrapping"
        }
    },
    2: {
        id: 2,
        name: "Serene Jasmine Vase",
        category: "Jasmine",
        price: 899,
        originalPrice: 1099,
        rating: 4.6,
        reviewsCount: 88,
        description: "Bring peace and delightful fragrance into your home with this lovely arrangement of fresh star jasmine flowers housed in a minimalist gold-rimmed glass vase.",
        images: [
            "https://images.unsplash.com/photo-1508784932217-4a72db352599?auto=format&fit=crop&w=500&q=80",
            "https://images.unsplash.com/photo-1533605016264-a89fa7c0a302?auto=format&fit=crop&w=500&q=80"
        ],
        details: {
            "Flower Type": "Fresh Star Jasmine",
            "Occasion": "Congratulation, Welcome, Home decor",
            "Delivery Options": "Next-day delivery only",
            "Packaging": "Glass vase included with secure cardboard boxing"
        }
    },
    3: {
        id: 3,
        name: "Pure White Lily Symphony",
        category: "Lily",
        price: 1499,
        originalPrice: 1799,
        rating: 4.9,
        reviewsCount: 145,
        description: "An elegant arrangement of pure white Asiatic lilies symbolizing purity and grace, accented with decorative fillers and premium wrapping paper.",
        images: [
            "https://images.unsplash.com/photo-1502977249166-824b3a8a4d6d?auto=format&fit=crop&w=500&q=80",
            "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=500&q=80"
        ],
        details: {
            "Flower Type": "Asiatic Lilies",
            "Occasion": "Sympathy, Wedding, Get Well Soon",
            "Delivery Options": "Same-day delivery available",
            "Packaging": "Elegant paper wrap with satin ribbon"
        }
    },
    4: {
        id: 4,
        name: "Golden Marigold Garland",
        category: "Marigold",
        price: 499,
        originalPrice: 599,
        rating: 4.7,
        reviewsCount: 210,
        description: "Authentic, freshly threaded golden marigold flower garlands, ideal for festive decorations, traditional house warmings, and religious ceremonies.",
        images: [
            "https://images.unsplash.com/photo-1587334206506-697667d54127?auto=format&fit=crop&w=500&q=80",
            "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=500&q=80"
        ],
        details: {
            "Flower Type": "Fresh Marigold",
            "Occasion": "Festivals (Diwali, Dussehra), Pooja, Housewarming",
            "Delivery Options": "Same-day delivery available",
            "Packaging": "Eco-friendly leaf package"
        }
    }
};

let cart = [];
let wishlist = [];

// Initialize Page
document.addEventListener("DOMContentLoaded", () => {
    setupCartPanel();
    setupQuickViewModal();
    setupProductDetailsPage();
    setupCheckoutStepper();
    setupAdminPanel();
    setupWishlist();
});

// Wishlist Functionality
function setupWishlist() {
    document.querySelectorAll(".product-wishlist-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.closest(".product-card")?.dataset.id || 1;
            btn.classList.toggle("active");
            
            const heartIcon = btn.querySelector("i") || btn;
            if (btn.classList.contains("active")) {
                if (!wishlist.includes(id)) wishlist.push(id);
                heartIcon.style.color = "var(--pink-dark)";
                showNotification("Added to wishlist!");
            } else {
                wishlist = wishlist.filter(item => item !== id);
                heartIcon.style.color = "var(--text-light)";
                showNotification("Removed from wishlist.");
            }
            updateWishlistCount();
        });
    });
}

function updateWishlistCount() {
    const badge = document.querySelector(".nav-actions .action-btn:nth-child(2) .badge");
    if (badge) {
        badge.innerText = wishlist.length;
        badge.style.display = wishlist.length > 0 ? "flex" : "none";
    }
}

// Shopping Cart Panel
function setupCartPanel() {
    const cartToggle = document.querySelector("#cart-toggle");
    const cartPanel = document.querySelector("#cart-panel");
    const closeCart = document.querySelector("#close-cart");

    if (cartToggle && cartPanel && closeCart) {
        cartToggle.addEventListener("click", (e) => {
            e.preventDefault();
            cartPanel.classList.add("open");
        });

        closeCart.addEventListener("click", () => {
            cartPanel.classList.remove("open");
        });
    }

    // Add to cart buttons (home & product listings)
    document.querySelectorAll(".add-cart-btn, .product-overlay .overlay-action:nth-child(2)").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const card = btn.closest(".product-card");
            if (card) {
                const id = parseInt(card.dataset.id);
                addToCart(id, 1);
            }
        });
    });
}

function addToCart(productId, quantity) {
    const product = productsMock[productId] || productsMock[1];
    const existing = cart.find(item => item.id === product.id);

    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.images[0],
            quantity: quantity
        });
    }

    updateCartUI();
    showNotification(`${product.name} added to cart!`);
    
    // Auto-open cart panel
    const cartPanel = document.querySelector("#cart-panel");
    if (cartPanel) cartPanel.classList.add("open");
}

function updateCartUI() {
    const container = document.querySelector("#cart-items-container");
    const subtotalEl = document.querySelector("#cart-subtotal-val");
    const badge = document.querySelector("#cart-badge");

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:50px 0; color:var(--text-light);">Your cart is empty.</div>`;
        if (subtotalEl) subtotalEl.innerText = "₹0.00";
        if (badge) badge.style.display = "none";
        return;
    }

    let subtotal = 0;
    let itemCount = 0;
    container.innerHTML = "";

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        itemCount += item.quantity;

        const itemHtml = `
            <div class="cart-item">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price} x ${item.quantity}</div>
                    <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        `;
        container.innerHTML += itemHtml;
    });

    if (subtotalEl) subtotalEl.innerText = `₹${subtotal}.00`;
    if (badge) {
        badge.innerText = itemCount;
        badge.style.display = "flex";
    }
}

window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    showNotification("Item removed from cart.");
};

// Quick View Modal
function setupQuickViewModal() {
    const backdrop = document.querySelector("#quickview-modal");
    const closeModal = document.querySelector("#close-quickview");

    if (backdrop && closeModal) {
        closeModal.addEventListener("click", () => {
            backdrop.style.display = "none";
        });

        backdrop.addEventListener("click", (e) => {
            if (e.target === backdrop) backdrop.style.display = "none";
        });
    }

    // Connect Quick View Triggers
    document.querySelectorAll(".product-overlay .overlay-action:first-child").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.closest(".product-card")?.dataset.id || 1;
            openQuickView(id);
        });
    });
}

function openQuickView(id) {
    const p = productsMock[id];
    const backdrop = document.querySelector("#quickview-modal");
    if (!p || !backdrop) return;

    // Load content dynamically into Quick View
    backdrop.querySelector(".quickview-main-img img").src = p.images[0];
    
    // Load thumbnails
    const thumbsContainer = backdrop.querySelector(".quickview-thumbs");
    thumbsContainer.innerHTML = "";
    p.images.forEach((imgSrc, idx) => {
        thumbsContainer.innerHTML += `
            <div class="quickview-thumb ${idx === 0 ? 'active' : ''}" onclick="changeQuickViewMainImage(this, '${imgSrc}')">
                <img src="${imgSrc}" alt="thumb">
            </div>
        `;
    });

    backdrop.querySelector(".quickview-details h2").innerText = p.name;
    backdrop.querySelector(".quickview-details .price").innerText = `₹${p.price}.00`;
    backdrop.querySelector(".quickview-details .price-original").innerText = `₹${p.originalPrice}.00`;
    backdrop.querySelector(".quickview-details .desc").innerText = p.description;
    
    // Setup quantity selector
    const qtyInput = backdrop.querySelector(".qty-input");
    if (qtyInput) qtyInput.value = 1;

    // Add to cart action from modal
    const actionBtn = backdrop.querySelector(".quickview-details .add-cart-btn");
    if (actionBtn) {
        actionBtn.onclick = () => {
            const quantity = parseInt(qtyInput ? qtyInput.value : 1);
            addToCart(p.id, quantity);
            backdrop.style.display = "none";
        };
    }

    // Display
    backdrop.style.display = "flex";
}

window.changeQuickViewMainImage = function(thumbElement, src) {
    document.querySelectorAll(".quickview-thumb").forEach(t => t.classList.remove("active"));
    thumbElement.classList.add("active");
    const mainImg = document.querySelector("#quickview-main-img-element");
    if (mainImg) mainImg.src = src;
};

// Quantity Adjusters
window.adjustQty = function(amount) {
    const qtyInput = document.querySelector(".qty-input");
    if (qtyInput) {
        let val = parseInt(qtyInput.value) + amount;
        if (val < 1) val = 1;
        qtyInput.value = val;
    }
};

// Product Details Page Image Zoom & Thumbs
function setupProductDetailsPage() {
    const mainImg = document.querySelector("#detail-main-img-element");
    const thumbs = document.querySelectorAll(".detail-thumb");

    if (mainImg) {
        thumbs.forEach(thumb => {
            thumb.addEventListener("click", () => {
                thumbs.forEach(t => t.classList.remove("active"));
                thumb.classList.add("active");
                mainImg.src = thumb.querySelector("img").src;
            });
        });
    }

    // Size Selection Button active states
    document.querySelectorAll(".size-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
        });
    });
}

// Checkout stepper and Mock Razorpay
function setupCheckoutStepper() {
    let currentStep = 1;
    const nextBtns = document.querySelectorAll(".next-step-btn");
    const prevBtns = document.querySelectorAll(".prev-step-btn");

    if (nextBtns.length > 0) {
        nextBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                if (validateStep(currentStep)) {
                    goToStep(currentStep + 1);
                }
            });
        });

        prevBtns.forEach(btn => {
            btn.addEventListener("click", () => {
                goToStep(currentStep - 1);
            });
        });
    }
}

function validateStep(step) {
    if (step === 1) {
        const address = document.querySelector("input[name='address-option']:checked");
        if (!address) {
            showNotification("Please select a delivery address.");
            return false;
        }
    } else if (step === 2) {
        const dateInput = document.querySelector("#delivery-date");
        const slotSelect = document.querySelector("#delivery-slot");
        if (!dateInput.value || !slotSelect.value) {
            showNotification("Please select a delivery date and slot.");
            return false;
        }
    }
    return true;
}

function goToStep(step) {
    const totalSteps = 4;
    if (step < 1 || step > totalSteps) return;

    // Update Steps Progress indicators
    document.querySelectorAll(".step-item").forEach((item, idx) => {
        item.classList.remove("active", "completed");
        if (idx + 1 < step) {
            item.classList.add("completed");
        } else if (idx + 1 === step) {
            item.classList.add("active");
        }
    });

    // Update Views
    document.querySelectorAll(".checkout-view").forEach((view, idx) => {
        view.style.display = (idx + 1 === step) ? "block" : "none";
    });

    currentStep = step;

    // If step 4 (Payment selection), setup the Razorpay Mock triggers
    if (step === 4) {
        setupPaymentMock();
    }
}

function setupPaymentMock() {
    const payBtn = document.querySelector("#pay-now-btn");
    if (payBtn) {
        payBtn.onclick = () => {
            // Trigger customized simulated popup
            showRazorpayPopup();
        };
    }
}

function showRazorpayPopup() {
    const modalHtml = `
        <div id="razorpay-popup" style="position:fixed; top:0; left:0; width:100vw; height:100vh; background-color:rgba(0,0,0,0.6); display:flex; align-items:center; justify-content:center; z-index:9999;">
            <div style="background-color:#ffffff; border-radius:12px; width:450px; overflow:hidden; box-shadow:0 10px 40px rgba(0,0,0,0.3); font-family:'Inter', sans-serif; animation:modalIn 0.3s ease-out;">
                <div style="background-color:#1172eb; color:#ffffff; padding:20px; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                        <div style="font-size:0.8rem; text-transform:uppercase; letter-spacing:1px; opacity:0.8;">Payment Gateway</div>
                        <div style="font-size:1.2rem; font-weight:600; font-family:'Playfair Display', serif;">Elegant Flowers Order</div>
                    </div>
                    <div style="font-size:1.4rem; font-weight:700;">₹1,349.00</div>
                </div>
                
                <div style="padding:25px;" id="razorpay-body">
                    <div style="margin-bottom:20px;">
                        <label style="display:block; font-size:0.75rem; font-weight:600; color:#5c5052; text-transform:uppercase; margin-bottom:8px;">Choose Payment Option</label>
                        <select id="payment-mock-type" style="width:100%; padding:10px; border:1px solid #f0e2e4; border-radius:6px; font-family:inherit;">
                            <option value="success">Credit/Debit Card (Simulate Success)</option>
                            <option value="failure">UPI / Wallet (Simulate Failure)</option>
                        </select>
                    </div>
                    <div style="margin-bottom:20px;">
                        <input type="text" placeholder="Card Number / UPI ID" value="4321 8765 2341 9012" style="width:100%; padding:10px; border:1px solid #f0e2e4; border-radius:6px; font-family:inherit;">
                    </div>
                    <div style="display:flex; gap:15px; margin-bottom:20px;">
                        <input type="text" placeholder="Expiry (MM/YY)" value="12/29" style="width:50%; padding:10px; border:1px solid #f0e2e4; border-radius:6px; font-family:inherit;">
                        <input type="password" placeholder="CVV" value="***" style="width:50%; padding:10px; border:1px solid #f0e2e4; border-radius:6px; font-family:inherit;">
                    </div>
                    <button onclick="processSimulatedPayment()" style="width:100%; background-color:#1172eb; color:#ffffff; border:none; padding:12px; border-radius:6px; font-weight:600; cursor:pointer;">Pay Securely via Razorpay</button>
                    <div style="text-align:center; margin-top:15px; font-size:0.75rem; color:#8e7d80;">Secured by Razorpay. Do not refresh this window.</div>
                </div>
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHtml);
}

window.processSimulatedPayment = function() {
    const body = document.querySelector("#razorpay-body");
    const payType = document.querySelector("#payment-mock-type").value;
    
    body.innerHTML = `
        <div style="text-align:center; padding:30px 0;">
            <div class="loader" style="border: 4px solid #f3f3f3; border-top: 4px solid #1172eb; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin:0 auto 15px;"></div>
            <div style="font-weight:600; color:#2c2526; margin-bottom:5px;">Verifying with bank...</div>
            <div style="font-size:0.8rem; color:#8e7d80;">Simulating standard 3D secure process</div>
        </div>
    `;

    // Spin animation inject
    const style = document.createElement('style');
    style.innerHTML = `@keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }`;
    document.head.appendChild(style);

    setTimeout(() => {
        document.querySelector("#razorpay-popup").remove();
        if (payType === "success") {
            window.location.href = "order-confirmation.html?status=success&orderId=EF987452";
        } else {
            window.location.href = "order-confirmation.html?status=failed";
        }
    }, 2000);
};

// Admin Panel Charts / Simulation
function setupAdminPanel() {
    const reportTable = document.querySelector("#sales-report-table");
    if (reportTable) {
        // Mock reports loading or export trigger
        document.querySelector("#export-excel-btn")?.addEventListener("click", () => {
            showNotification("Downloading Sales Report (Excel)...");
        });
        document.querySelector("#export-pdf-btn")?.addEventListener("click", () => {
            showNotification("Generating Sales PDF...");
        });
    }
}

// Global Notification Utility
function showNotification(message) {
    const exist = document.querySelector(".toast-notification");
    if (exist) exist.remove();

    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.innerText = message;
    
    // Style Toast
    Object.assign(toast.style, {
        position: "fixed",
        bottom: "30px",
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "var(--text-dark)",
        color: "var(--primary-white)",
        padding: "12px 30px",
        borderRadius: "30px",
        boxShadow: "0 5px 25px rgba(0,0,0,0.15)",
        zIndex: "9999",
        fontSize: "0.9rem",
        fontWeight: "500",
        opacity: "0",
        transition: "opacity 0.3s ease, bottom 0.3s ease"
    });

    document.body.appendChild(toast);
    
    // Trigger transition
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.bottom = "40px";
    }, 50);

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}
