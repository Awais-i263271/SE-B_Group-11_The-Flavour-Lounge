## 1st prompt 
Create pages/checkout.html for "The Flavor Lounge" website. Strictly match the exact color palette, typography, CSS variables, navbar, and footer from index.html and existing pages. 

Include the following sections:
- A clean two-column layout: Left side for Delivery Details (Full Name, Phone Number, Email, Delivery Address, City, Special Instructions) and Payment Method selection (Cash on Delivery, Credit/Debit Card with conditional inputs, JazzCash/EasyPaisa).
- Right side for an Order Summary card displaying cart items (dynamically loaded from localStorage if available, with realistic fallback items), subtotal, delivery fee, tax, promo code input, and a prominent "Place Order" button that redirects to pages/order-confirmation.html.
- Ensure full mobile responsiveness and interactive form validation.

## Ai response
Created checkout.html matching the dark bistro theme, CSS variables (--color-espresso, --color-charcoal, --color-offwhite, --color-orange, --color-gold), typography (Playfair Display and Poppins), navbar, and footer from index.html and style.css.

Implemented Sections & Features
Two-Column Responsive Layout:
Left Column (col-lg-7):
Delivery Details: Full Name, Phone Number, Email Address, Delivery Address, City (with datalist suggestions), and optional Special Instructions.
Payment Method Selection: Cash on Delivery (default), Credit/Debit Card (with conditional Cardholder Name, formatted Card Number, MM/YY Expiry Date, and CVV inputs), and JazzCash / EasyPaisa (with conditional Wallet Provider and Mobile Account Number inputs).
Right Column (col-lg-5):
Sticky Order Summary Card: Dynamically loads cart items from localStorage via FlavourCart.getCart() (flavourLoungeCart), with realistic fallback dishes when the cart is empty, plus Subtotal, Discount, Delivery Fee (Rs. 50), Tax (5%), Total, Promo Code input (FLAVOUR10 and WELCOME100, synced with flavourPromo), and a Place Order button.
Interactive Form Validation & Redirect:
Client-side validation on blur, input, and submit with inline error messages, aria-invalid attributes, and focus management.
On valid submission, saves the order summary to localStorage (flavourLastOrder), clears flavourLoungeCart (if populated from cart) and flavourPromo, and redirects to order-confirmation.html (pages/order-confirmation.html).

## 2nd prompt
Create pages/order-confirmation.html for "The Flavor Lounge" website. Inspect pages/checkout.html and pages/cart.html first, and maintain 100% design consistency (exact navbar, footer, CSS variables, fonts, buttons, and color scheme).

Include the following elements:
- A centered confirmation hero card with an animated checkmark icon, "Thank You! Your Order is Confirmed" heading, and a dynamically generated Order ID (e.g., #TFL-84920).
- Estimated delivery time badge (e.g., "35–45 mins").
- An itemized receipt summary showing the ordered items (pulling from the order/cart data stored in localStorage during checkout, with clean fallback items), payment method, delivery address, and total paid.
- Two clear action buttons: "Track Your Order" (linking directly to order-tracking.html) and "Back to Home" (linking to ../index.html).
 ## Ai response
 Created order-confirmation.html matching the exact navbar, footer, CSS variables, typography, buttons, and color scheme from checkout.html, cart.html, and style.css.

Implemented Elements
Confirmation Hero Card:
Animated SVG checkmark with pulsing ring (popIn, drawStroke, and pulseRing keyframes).
"Thank You! Your Order is Confirmed" heading.
Dynamically populated Order ID (e.g., #TFL-84920, reading from flavourLastOrder in localStorage or generating a #TFL-XXXXX ID).
Estimated Delivery Time badge (Estimated Delivery: 35–45 mins).
Delivery & Payment Details:
Displays customer name, delivery address, and payment method (Cash on Delivery, Credit / Debit Card, or JazzCash / EasyPaisa).
Itemized Receipt Summary:
Dynamically renders ordered items from flavourLastOrder (or FlavourCart.getCart() / clean fallback dishes), along with Subtotal, Discount (when applied), Delivery Fee (Rs. 50), Tax (5%), and Total Paid.
Action Buttons:
Track Your Order (order-tracking.html)
Back to Home (../index.html)

## 3rd prompt 
Create pages/order-tracking.html for "The Flavor Lounge" website. Inspect pages/order-confirmation.html and pages/checkout.html first, and maintain 100% design consistency (exact navbar, footer, CSS variables, fonts, buttons, and color scheme).

Include the following features:
- An Order Lookup bar at the top where users can enter an Order ID (automatically pre-filled from localStorage if an order was just placed on checkout/order-confirmation, or defaulted to a sample ID like #TFL-84920 so the tracker shows an active state immediately).
- A visual 4-step progress tracker (horizontal on desktop, vertical on mobile) with clear completed, active, and pending states plus timestamps for: 1. Order Confirmed, 2. Preparing in Kitchen, 3. Out for Delivery, 4. Delivered.
- A live status details card showing rider information (name, bike/vehicle info, and a call button), estimated arrival countdown, and a summary of the ordered items.
- Interactive JavaScript controls allowing the user to simulate advancing the order status step-by-step or looking up a different Order ID, plus a "Back to Home" button linking to ../index.html.


## Ai prompt
Created order-tracking.html matching the exact navbar, footer, CSS variables, fonts, buttons, and color scheme from order-confirmation.html, checkout.html, and style.css.

Implemented Features
Order Lookup Bar:
Pre-fills from localStorage (flavourLastOrder.orderId) if an order was just placed, or defaults to #TFL-84920.
Validates and updates the active tracker when a different Order ID is entered.
Responsive 4-Step Progress Tracker:
Horizontal layout on desktop (>= 768px) and vertical layout on mobile (< 768px).
Distinct completed, active (pulsing gold node), and pending states with timestamps for:
Order Confirmed
Preparing in Kitchen
Out for Delivery
Delivered
Live Status Details & Ordered Items Summary:
Estimated Arrival Countdown (MM:SS ticking timer that updates per stage and displays Arrived! when delivered).
Rider Information Card (rider name, bike/plate info, and a tel: Call Rider button) plus delivery destination.
Ordered Items Summary loaded from flavourLastOrder with clean fallback dishes, payment method badge, and order total.
Interactive Controls & Navigation:
Simulate Next Step and Reset buttons to step through the delivery lifecycle, plus Back to Home (../index.html) and Order Again (menu.html) buttons.

