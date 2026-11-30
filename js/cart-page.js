// ==========================================================================
// The Flavour Lounge - Shopping Cart Page Logic
// Uses the shared window.FlavourCart helper from js/cart.js
// Mobile-friendly interactivity: compact cards, sticky bar, accordion & 5s undo
// ==========================================================================

// localStorage key for applied promo code
const PROMO_STORAGE_KEY = "flavourPromo";

// Order rules and fee constants
const MIN_QTY = 1;
const MAX_QTY = 20;
const DELIVERY_FEE = 50;
const TAX_RATE = 0.05;
const WELCOME_MIN_SUBTOTAL = 1000;

// State tracking for the 5-second undo toast
let lastRemovedItem = null;
let undoTimer = null;

// Fallback SVG image used if an item does not have an image or fails to load
const FALLBACK_IMAGE = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="180" viewBox="0 0 240 180">
        <rect width="240" height="180" fill="#800000"/>
        <circle cx="120" cy="82" r="42" fill="#FFF8E7" stroke="#FF6B00" stroke-width="3"/>
        <text x="120" y="87" text-anchor="middle" fill="#800000" font-family="Georgia, serif" font-size="13" font-weight="bold">DISH</text>
        <text x="120" y="152" text-anchor="middle" fill="#FFF8E7" font-family="Poppins, sans-serif" font-size="12">The Flavour Lounge</text>
    </svg>
`);

/**
 * Safely retrieve the cart array from the shared FlavourCart helper.
 * Handles corrupted localStorage gracefully without crashing or throwing console errors.
 * Pre-validates JSON before delegating to FlavourCart to avoid triggering console.error.
 * @returns {Array<Object>} The array of valid cart items, or empty array on corruption.
 */
function safelyGetCart() {
    try {
        const raw = localStorage.getItem("flavourLoungeCart");
        if (raw) {
            try {
                const parsed = JSON.parse(raw);
                if (!Array.isArray(parsed)) {
                    // Corrupted data structure: reset to empty array safely
                    localStorage.setItem("flavourLoungeCart", "[]");
                    return [];
                }
            } catch (jsonErr) {
                // Corrupted JSON syntax: reset to empty array safely so helper never throws
                localStorage.setItem("flavourLoungeCart", "[]");
                return [];
            }
        }
        if (typeof FlavourCart !== "undefined" && typeof FlavourCart.getCart === "function") {
            const cart = FlavourCart.getCart();
            return Array.isArray(cart) ? cart : [];
        }
    } catch (err) {
        // Fallback protection: return empty array without logging errors
        return [];
    }
    return [];
}

/**
 * Safely read the saved promo object { code, discountAmount } from localStorage.
 * Handles corrupted or malformed JSON gracefully.
 * @returns {{ code: string, discountAmount: number } | null}
 */
function getSavedPromo() {
    try {
        const rawPromo = localStorage.getItem(PROMO_STORAGE_KEY);
        if (!rawPromo) {
            return null;
        }
        try {
            const parsed = JSON.parse(rawPromo);
            return parsed && typeof parsed.code === "string" ? parsed : null;
        } catch (jsonErr) {
            // Clean up corrupted promo entry safely
            localStorage.removeItem(PROMO_STORAGE_KEY);
            return null;
        }
    } catch (error) {
        return null;
    }
}

/**
 * Save applied promo { code, discountAmount } to localStorage safely.
 * @param {string} code
 * @param {number} discountAmount
 */
function savePromo(code, discountAmount) {
    try {
        localStorage.setItem(
            PROMO_STORAGE_KEY,
            JSON.stringify({ code: code, discountAmount: discountAmount })
        );
    } catch (err) {
        console.warn("Unable to save promo to localStorage:", err);
    }
}

/**
 * Remove saved promo from localStorage safely.
 */
function clearPromo() {
    try {
        localStorage.removeItem(PROMO_STORAGE_KEY);
    } catch (err) {
        console.warn("Unable to clear promo from localStorage:", err);
    }
}

/**
 * Format numeric currency consistently as "Rs. 1,234".
 * @param {number} amount
 * @returns {string}
 */
function formatPrice(amount) {
    const rounded = Math.round(Number(amount) || 0);
    return "Rs. " + rounded.toLocaleString("en-US");
}

/**
 * Escape HTML special characters to prevent XSS injection.
 * @param {string} text
 * @returns {string}
 */
function escapeHtml(text) {
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

/**
 * Display status or validation message under the promo code input.
 * @param {string} message
 * @param {"error" | "success" | ""} type
 */
function setPromoMessage(message, type) {
    const promoMessage = document.getElementById("promoMessage");
    if (!promoMessage) {
        return;
    }
    promoMessage.textContent = message;
    promoMessage.classList.remove("is-error", "is-success");

    if (type === "error") {
        promoMessage.classList.add("is-error");
    } else if (type === "success") {
        promoMessage.classList.add("is-success");
    }
}

/**
 * Validate a promo code against current subtotal and calculate discount.
 * Supports FLAVOUR10 (10% off) and WELCOME100 (Rs. 100 off on Rs. 1000+).
 * @param {string} code
 * @param {number} subtotal
 * @returns {{ valid: boolean, discountAmount: number, message: string }}
 */
function evaluatePromoCode(code, subtotal) {
    if (!code) {
        return { valid: false, discountAmount: 0, message: "Please enter a promo code." };
    }

    if (code === "FLAVOUR10") {
        if (subtotal <= 0) {
            return { valid: false, discountAmount: 0, message: "Add items to your cart before applying a promo code." };
        }
        const discount = Math.round(subtotal * 0.10);
        return { valid: true, discountAmount: discount, message: "Promo FLAVOUR10 applied (10% off)." };
    }

    if (code === "WELCOME100") {
        if (subtotal < WELCOME_MIN_SUBTOTAL) {
            return {
                valid: false,
                discountAmount: 0,
                message: "WELCOME100 requires a minimum subtotal of Rs. 1,000."
            };
        }
        return { valid: true, discountAmount: 100, message: "Promo WELCOME100 applied (Rs. 100 off)." };
    }

    return {
        valid: false,
        discountAmount: 0,
        message: "Invalid promo code. Try FLAVOUR10 or WELCOME100."
    };
}

/**
 * Calculate and update Order Summary and the Mobile Sticky Bottom Bar.
 * Live syncs Subtotal, Delivery Fee, Tax, Total and button disabled states.
 * @param {Array<Object>} cart
 */
function updateOrderSummary(cart) {
    const subtotalElement = document.getElementById("summarySubtotal");
    const discountRow = document.getElementById("discountRow");
    const appliedPromoLabel = document.getElementById("appliedPromoLabel");
    const summaryDiscount = document.getElementById("summaryDiscount");
    const deliveryElement = document.getElementById("summaryDelivery");
    const taxElement = document.getElementById("summaryTax");
    const totalElement = document.getElementById("summaryTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const promoInput = document.getElementById("promoInput");

    // Mobile sticky checkout bar elements
    const mobileStickyTotal = document.getElementById("mobileStickyTotal");
    const mobileCheckoutBtn = document.getElementById("mobileCheckoutBtn");

    // Guard: if FlavourCart failed to load, show zeros and disable checkout
    if (typeof FlavourCart === "undefined") {
        if (subtotalElement) subtotalElement.textContent = "Rs. 0";
        if (deliveryElement) deliveryElement.textContent = "Rs. 0";
        if (taxElement) taxElement.textContent = "Rs. 0";
        if (totalElement) totalElement.textContent = "Rs. 0";
        if (mobileStickyTotal) mobileStickyTotal.textContent = "Rs. 0";

        if (checkoutBtn) {
            checkoutBtn.classList.add("disabled");
            checkoutBtn.setAttribute("aria-disabled", "true");
        }
        if (mobileCheckoutBtn) {
            mobileCheckoutBtn.classList.add("disabled");
            mobileCheckoutBtn.setAttribute("aria-disabled", "true");
            mobileCheckoutBtn.textContent = "Cart is Empty";
        }
        return;
    }

    // Subtotal calculation via shared FlavourCart helper
    const subtotal = FlavourCart.getTotalPrice(cart);
    const isEmpty = !Array.isArray(cart) || cart.length === 0;
    const deliveryFee = isEmpty ? 0 : DELIVERY_FEE;

    let discountAmount = 0;
    const savedPromo = getSavedPromo();

    if (isEmpty) {
        if (savedPromo) {
            clearPromo();
            setPromoMessage("", "");
        }
    } else if (savedPromo) {
        const result = evaluatePromoCode(savedPromo.code, subtotal);
        if (result.valid) {
            discountAmount = result.discountAmount;
            savePromo(savedPromo.code, discountAmount);
            if (promoInput && !promoInput.value) {
                promoInput.value = savedPromo.code;
            }
            if (appliedPromoLabel) appliedPromoLabel.textContent = savedPromo.code;
            if (summaryDiscount) summaryDiscount.textContent = "- " + formatPrice(discountAmount);
            if (discountRow) discountRow.classList.remove("d-none");
        } else {
            clearPromo();
            setPromoMessage(result.message, "error");
        }
    }

    if (discountAmount === 0 && discountRow) {
        discountRow.classList.add("d-none");
    }

    // Tax is 5% of the subtotal after discount
    const subtotalAfterDiscount = Math.max(0, subtotal - discountAmount);
    const tax = isEmpty ? 0 : Math.round(subtotalAfterDiscount * TAX_RATE);
    const total = subtotalAfterDiscount + deliveryFee + tax;
    const formattedTotal = formatPrice(total);

    if (subtotalElement) subtotalElement.textContent = formatPrice(subtotal);
    if (deliveryElement) deliveryElement.textContent = formatPrice(deliveryFee);
    if (taxElement) taxElement.textContent = formatPrice(tax);
    if (totalElement) totalElement.textContent = formattedTotal;

    // Live update mobile sticky bottom bar
    if (mobileStickyTotal) {
        mobileStickyTotal.textContent = formattedTotal;
    }

    // Disable / enable checkout buttons on desktop and mobile
    if (isEmpty) {
        if (checkoutBtn) {
            checkoutBtn.classList.add("disabled");
            checkoutBtn.setAttribute("aria-disabled", "true");
            checkoutBtn.setAttribute("tabindex", "-1");
        }
        if (mobileCheckoutBtn) {
            mobileCheckoutBtn.classList.add("disabled");
            mobileCheckoutBtn.setAttribute("aria-disabled", "true");
            mobileCheckoutBtn.setAttribute("tabindex", "-1");
            mobileCheckoutBtn.textContent = "Cart is Empty";
        }
    } else {
        if (checkoutBtn) {
            checkoutBtn.classList.remove("disabled");
            checkoutBtn.removeAttribute("aria-disabled");
            checkoutBtn.removeAttribute("tabindex");
        }
        if (mobileCheckoutBtn) {
            mobileCheckoutBtn.classList.remove("disabled");
            mobileCheckoutBtn.removeAttribute("aria-disabled");
            mobileCheckoutBtn.removeAttribute("tabindex");
            mobileCheckoutBtn.textContent = "Proceed to Checkout";
        }
    }
}

/**
 * Display an inline validation error message for quantity boundaries.
 * @param {string} itemId
 * @param {string} message
 */
function showInlineQtyError(itemId, message) {
    const errorElement = document.querySelector(`.qty-error[data-error-id="${CSS.escape(itemId)}"]`);
    if (errorElement) {
        errorElement.textContent = message;
    }
}

/**
 * Change an item's quantity (+1 or -1) while enforcing 1..20 limits.
 * @param {string} itemId
 * @param {number} delta
 */
function changeQuantity(itemId, delta) {
    const cart = safelyGetCart();
    const item = cart.find(function (entry) {
        return entry.id === String(itemId);
    });

    if (!item) {
        return;
    }

    const nextQty = (Number(item.quantity) || 1) + delta;

    if (nextQty < MIN_QTY) {
        showInlineQtyError(itemId, "Minimum quantity is 1.");
        return;
    }

    if (nextQty > MAX_QTY) {
        showInlineQtyError(itemId, "Maximum quantity is 20.");
        return;
    }

    // Update via shared helper (saves to flavourLoungeCart and syncs badges)
    FlavourCart.updateQuantity(itemId, nextQty);
    renderCart();
}

/**
 * Show a Bootstrap toast with an Undo button for 5 seconds when an item is removed.
 * @param {string} itemName
 */
function showItemRemovedToast(itemName) {
    const toastEl = document.getElementById("cartToast");
    const toastMsgEl = document.getElementById("toastMessage");

    if (!toastEl) {
        return;
    }

    if (toastMsgEl) {
        // Always display "Item removed" per specification
        toastMsgEl.textContent = "Item removed";
    }

    // Initialize or retrieve Bootstrap toast instance
    if (typeof bootstrap !== "undefined" && bootstrap.Toast) {
        const toast = bootstrap.Toast.getOrCreateInstance(toastEl, {
            delay: 5000,
            autohide: true
        });
        toast.show();
    }
}

/**
 * Delete an item from the cart, save its state for 5-second undo, and show toast.
 * @param {string} itemId
 */
function deleteCartItem(itemId) {
    const cart = safelyGetCart();
    const itemIndex = cart.findIndex(function (entry) {
        return entry.id === String(itemId);
    });

    if (itemIndex === -1) {
        return;
    }

    const removedItem = cart[itemIndex];

    // Store a copy of the removed item with its original index for undo
    lastRemovedItem = {
        item: Object.assign({}, removedItem),
        index: itemIndex
    };

    // Remove from cart and re-render
    FlavourCart.removeItem(itemId);
    renderCart();

    // Show Bootstrap toast notification
    showItemRemovedToast(removedItem.name);

    // Clear any previous timer and set 5-second expiration
    if (undoTimer) {
        clearTimeout(undoTimer);
    }
    undoTimer = setTimeout(function () {
        lastRemovedItem = null;
    }, 5000);
}

/**
 * Restore the last removed item into the cart within the 5-second window.
 */
function undoRemoveItem() {
    if (!lastRemovedItem) {
        return;
    }

    if (undoTimer) {
        clearTimeout(undoTimer);
        undoTimer = null;
    }

    const cart = safelyGetCart();
    const insertIndex = Math.min(lastRemovedItem.index, cart.length);

    // Re-insert the item at its previous position
    cart.splice(insertIndex, 0, lastRemovedItem.item);
    FlavourCart.saveCart(cart);

    lastRemovedItem = null;

    // Hide the toast
    const toastEl = document.getElementById("cartToast");
    if (toastEl && typeof bootstrap !== "undefined" && bootstrap.Toast) {
        const toast = bootstrap.Toast.getInstance(toastEl);
        if (toast) {
            toast.hide();
        }
    }

    renderCart();
}

/**
 * Render all cart items (or empty cart state), Order Summary, and navbar badge.
 * Builds compact mobile cards on screens < 768px with 44x44px touch targets.
 */
function renderCart() {
    const cartContainer = document.getElementById("cartContainer");
    if (!cartContainer) {
        return;
    }

    // Safely retrieve cart items
    const cart = safelyGetCart();

    // Keep navbar badge and Order Summary in sync
    if (typeof FlavourCart !== "undefined" && typeof FlavourCart.updateCartBadge === "function") {
        FlavourCart.updateCartBadge();
    }
    updateOrderSummary(cart);

    // Render empty cart state
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart-box text-center">
                <p class="empty-cart-badge mb-2">&#9733; Ready When You Are</p>
                <h2 class="h3 fw-bold empty-cart-title mb-3">Your cart is empty</h2>
                <p class="text-muted mx-auto mb-4">
                    Explore our freshly prepared Pakistani dishes and chef's combo deals to start your order.
                </p>
                <div class="d-flex flex-wrap justify-content-center gap-3">
                    <a href="menu.html" class="btn btn-flavour-primary">Browse Menu</a>
                    <a href="special-deals.html" class="btn btn-flavour-outline">Browse Deals</a>
                </div>
            </div>
        `;
        return;
    }

    let rowsHtml = "";

    // Render each item: on mobile (< 768px), turns into compact card (photo left, stacked details right)
    cart.forEach(function (item) {
        const safeId = escapeHtml(item.id || "");
        const safeName = escapeHtml(item.name || "Dish");
        const unitPrice = Number(item.price) || 0;
        const qty = Number(item.quantity) || 1;
        const lineTotal = unitPrice * qty;

        // Missing or broken image fallback handling
        const hasValidImage = item.image && typeof item.image === "string" && item.image.trim() !== "";
        const imageSrc = hasValidImage ? escapeHtml(item.image) : FALLBACK_IMAGE;

        rowsHtml += `
            <article class="cart-item-row mb-3" data-item-id="${safeId}">
                <div class="cart-item-card">
                    <!-- Dish photo on the left -->
                    <div class="cart-item-media">
                        <img
                            src="${imageSrc}"
                            alt="${safeName}"
                            class="cart-item-img"
                            onerror="this.onerror=null; this.src='${FALLBACK_IMAGE}';"
                            loading="lazy"
                        >
                    </div>

                    <!-- Name, unit price, quantity controls and line total stacked on the right -->
                    <div class="cart-item-details">
                        <!-- Dish Name and Unit Price -->
                        <div class="cart-item-title-group">
                            <h2 class="h6 cart-item-name mb-1">${safeName}</h2>
                            <p class="unit-price mb-0">Unit Price: ${formatPrice(unitPrice)}</p>
                        </div>

                        <!-- Quantity Minus / Plus Control (44x44px touch targets) -->
                        <div class="cart-item-qty-group">
                            <div class="qty-control" role="group" aria-label="Quantity for ${safeName}">
                                <button
                                    type="button"
                                    class="btn-qty btn-minus"
                                    data-item-id="${safeId}"
                                    aria-label="Decrease quantity of ${safeName}"
                                >-</button>
                                <span class="qty-value" aria-label="Current quantity">${qty}</span>
                                <button
                                    type="button"
                                    class="btn-qty btn-plus"
                                    data-item-id="${safeId}"
                                    aria-label="Increase quantity of ${safeName}"
                                >+</button>
                            </div>
                            <div class="qty-error mt-1" data-error-id="${safeId}" role="alert"></div>
                        </div>

                        <!-- Line Total -->
                        <div class="cart-item-total-group">
                            <span class="d-none d-md-block small unit-price">Line Total</span>
                            <span class="line-total-label d-md-none small text-muted">Total: </span>
                            <span class="line-total">${formatPrice(lineTotal)}</span>
                        </div>

                        <!-- Remove Button (at least 44x44px touch target) -->
                        <div class="cart-item-remove-group">
                            <button
                                type="button"
                                class="btn-remove"
                                data-item-id="${safeId}"
                                aria-label="Remove ${safeName} from cart"
                            >
                                <i class="bi bi-trash3 me-1" aria-hidden="true"></i>Remove
                            </button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    });

    cartContainer.innerHTML = rowsHtml;
}

/**
 * Handle promo code submission and apply discount.
 * @param {Event} event
 */
function handlePromoSubmit(event) {
    event.preventDefault();

    if (typeof FlavourCart === "undefined") {
        setPromoMessage("Cart helper unavailable. Please reload the page.", "error");
        return;
    }

    const promoInput = document.getElementById("promoInput");
    if (!promoInput) {
        return;
    }

    const rawCode = promoInput.value.trim().toUpperCase();
    const cart = safelyGetCart();
    const subtotal = FlavourCart.getTotalPrice(cart);

    const result = evaluatePromoCode(rawCode, subtotal);

    if (!result.valid) {
        setPromoMessage(result.message, "error");
        return;
    }

    savePromo(rawCode, result.discountAmount);
    setPromoMessage(result.message, "success");
    updateOrderSummary(cart);
}

/**
 * Synchronize aria-expanded and arrow indicators for the mobile order summary accordion.
 */
function setupAccordionSync() {
    const collapseEl = document.getElementById("summaryAccordionCollapse");
    const toggleBtn = document.getElementById("summaryAccordionToggle");

    if (!collapseEl || !toggleBtn) {
        return;
    }

    collapseEl.addEventListener("show.bs.collapse", function () {
        toggleBtn.setAttribute("aria-expanded", "true");
        toggleBtn.classList.remove("collapsed");
    });

    collapseEl.addEventListener("hide.bs.collapse", function () {
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.classList.add("collapsed");
    });
}

// Initialize cart page once the DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
    try {
        renderCart();

        const restoredPromo = getSavedPromo();
        if (restoredPromo && safelyGetCart().length > 0) {
            setPromoMessage("Promo " + restoredPromo.code + " applied.", "success");
        }
    } catch (err) {
        console.warn("Cart initialization recovered gracefully:", err);
        const cartContainer = document.getElementById("cartContainer");
        if (cartContainer) {
            cartContainer.innerHTML = `
                <div class="empty-cart-box text-center">
                    <h2 class="h3 fw-bold empty-cart-title mb-3">Your cart is empty</h2>
                    <div class="d-flex flex-wrap justify-content-center gap-3">
                        <a href="menu.html" class="btn btn-flavour-primary">Browse Menu</a>
                        <a href="special-deals.html" class="btn btn-flavour-outline">Browse Deals</a>
                    </div>
                </div>
            `;
        }
    }

    // Set up accordion toggle event listener
    setupAccordionSync();

    const cartContainer = document.getElementById("cartContainer");
    const promoForm = document.getElementById("promoForm");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const mobileCheckoutBtn = document.getElementById("mobileCheckoutBtn");
    const toastUndoBtn = document.getElementById("toastUndoBtn");

    // Event delegation for cart item actions (minus, plus, remove)
    if (cartContainer) {
        cartContainer.addEventListener("click", function (event) {
            const minusBtn = event.target.closest(".btn-minus");
            if (minusBtn) {
                changeQuantity(minusBtn.getAttribute("data-item-id"), -1);
                return;
            }

            const plusBtn = event.target.closest(".btn-plus");
            if (plusBtn) {
                changeQuantity(plusBtn.getAttribute("data-item-id"), 1);
                return;
            }

            const removeBtn = event.target.closest(".btn-remove");
            if (removeBtn) {
                deleteCartItem(removeBtn.getAttribute("data-item-id"));
            }
        });
    }

    // Undo button click handler inside toast
    if (toastUndoBtn) {
        toastUndoBtn.addEventListener("click", function () {
            undoRemoveItem();
        });
    }

    // Promo code form submission
    if (promoForm) {
        promoForm.addEventListener("submit", handlePromoSubmit);
    }

    // Prevent checkout navigation when cart is empty
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", function (event) {
            if (checkoutBtn.classList.contains("disabled") || checkoutBtn.getAttribute("aria-disabled") === "true") {
                event.preventDefault();
            }
        });
    }

    if (mobileCheckoutBtn) {
        mobileCheckoutBtn.addEventListener("click", function (event) {
            if (mobileCheckoutBtn.classList.contains("disabled") || mobileCheckoutBtn.getAttribute("aria-disabled") === "true") {
                event.preventDefault();
            }
        });
    }
});
