# 🔥 The Flavour Lounge — Restaurant & Online Food Ordering Web Prototype

**Course:** CS1002 — Introduction to Information and Communication Technologies (IICT)  
**Semester:** Fall 2026  
**Section & Group:** SE-B — Group 11  
**Project Category:** Web Design & Frontend Development Prototype (E-Commerce / Hospitality)  

---
## 🌐 Website Live Link
👉 **[Open Live Website — The Flavour Lounge](https://awais-i263271.github.io/SE-B_Group-11_The-Flavour-Lounge/)**

---

## 1. Project Statement & Objective
### Problem Statement
Local specialty restaurants often rely on disjointed phone orders or cluttered third-party aggregators, resulting in menu confusion, unclear combo pricing, and zero post-order visibility for customers.

### Proposed Solution
**The Flavour Lounge** is a cohesive, multi-page frontend web prototype designed to provide an end-to-end digital dining and delivery experience. It streamlines food discovery across Pakistani and Chinese cuisines, simplifies combo deal selection, and simulates a complete checkout and real-time order tracking workflow.

---

## 2. Target Audience & User Personas
* **Local Diners & Families (Islamabad):** Looking for authentic Pakistani heritage platters (*The Desi Darbar*) and Chinese cuisine with transparent pricing.
* **Students & Office Professionals:** Seeking quick combo deals, fast cart management, and live delivery status updates.
* **Event & Catering Clients:** Using the direct inquiry portal to request bulk orders or private event arrangements.

---

## 3. Website Sitemap & User Flow
```text
[index.html] (Home / Landing Page)
 ├── [pages/menu.html]          ──► Cuisine & Dish Exploration (Desi / Chinese)
 ├── [pages/special-deals.html] ──► Promotional Combos & Discounts
 ├── [pages/reviews.html]       ──► Customer Ratings & Feedback Submission
 ├── [pages/about.html]         ──► Brand Story, Vision & Kitchen Standards
 ├── [pages/contact.html]       ──► Location, Operating Hours & Inquiry Form
 └── [pages/cart.html]          ──► Dynamic Shopping Cart
       └── [pages/checkout.html]          ──► Delivery Details & Payment Selection
             └── [pages/order-confirmation.html] ──► Digital Receipt & Order ID
                   └── [pages/order-tracking.html]     ──► Live Step-by-Step Order Status
```


## 4. Page-by-Page Functional Breakdown

| Page | File Path | Key Features & Functionality |
| :--- | :--- | :--- |
| **Home** | `index.html` | Hero showcase, Chef's Spotlight card, quick navigation CTAs, and live cart counter. |
| **Menu** | `pages/menu.html` | Categorized menu (*The Desi Darbar* & Chinese kitchens), interactive category toggles, dish cards, and Add-to-Cart triggers. |
| **Special Deals** | `pages/special-deals.html` | Filterable promotional combos (*All Deals, Biryani, BBQ, Combos, Drinks*) with discount badges. |
| **Reviews** | `pages/reviews.html` | Aggregate star rating summary (`4.3 / 5.0`), verified guest testimonials, and interactive review submission form. |
| **About Us** | `pages/about.html` | Brand origin story (Est. 2019, F-10 Markaz), culinary philosophy, and hygiene/quality commitments. |
| **Contact Us** | `pages/contact.html` | Interactive customer support/catering form, address details, phone/email contacts, and operating hours. |
| **Shopping Cart** | `pages/cart.html` | Persistent item list via `localStorage`, quantity controls (`+`/`-`), item removal, and automatic subtotal/tax calculation. |
| **Checkout** | `pages/checkout.html` | Customer delivery form validation, payment method selection (Cash on Delivery / Card), and live order summary. |
| **Confirmation** | `pages/order-confirmation.html` | Auto-generated Order ID, itemized invoice summary, estimated delivery window, and direct tracking link. |
| **Order Tracking** | `pages/order-tracking.html` | Visual multi-stage progress tracker (*Order Confirmed → Preparing → Out for Delivery → Delivered*). |


## 5. UI/UX Design System & Technical Architecture

### Design Consistency
* **Color Palette:** Deep Charcoal/Espresso background (`#120f0d` / `#1c1815`), Warm Ivory typography (`#f5f0eb`), and Signature Flame Orange (`#ff6b00`) for primary actions and active states.
* **Typography:** Editorial serif headings paired with clean sans-serif body text for high readability.
* **Responsive Layout:** Built using CSS Flexbox and Grid to adapt cleanly across desktop, tablet, and mobile viewports.

### Directory Structure
```text
SE-B_Group-11_The-Flavour-Lounge/
├── index.html
├── README.md
├── pages/
│   ├── about.html
│   ├── cart.html
│   ├── checkout.html
│   ├── chinese.html
│   ├── contact.html
│   ├── desi-cuisine.html
│   ├── desi.html
│   ├── menu.html
│   ├── order-confirmation.html
│   ├── order-tracking.html
│   ├── reviews.html
│   ├── rice-curry.html
│   ├── sides-addon.html
│   ├── special-deals.html
│   └── tandoor-bread.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── [menu, hero, and promotional assets]
```

### Technologies Used
- **HTML5:** Semantic markup (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and accessible form controls.
- **CSS3:** Custom properties (variables), Flexbox/Grid layouts, hover transitions, and responsive media queries.
- **JavaScript (Vanilla ES6+):** DOM manipulation, dynamic cart state persistence (`localStorage`), category filtering, and form validation.


## 6. Installation & Execution Steps
1. **Clone the Repository:**
   ```bash
   git clone https://github.com/Awais-i263271/SE-B_Group-11_The-Flavour-Lounge.git
   ```

2. **Navigate to Project Folder:**
   ```bash
   cd SE-B_Group-11_The-Flavour-Lounge
   ```
3. **Launch the Prototype:**
    - Open the folder in **VS Code**, right-click `index.html`, and select **Open with Live Server**.
    - Alternatively, double-click `index.html` to open it directly in Chrome, Edge, or Firefox.

## 7. Team Contributions & Git Workflow
All members collaborated using a feature-branch workflow on GitHub, merging tested changes into `main` via Pull Requests:

| Team Member | Roll Number | GitHub Username | Assigned Pages & Responsibilities |
| :--- | :--- | :--- | :--- |
| **Awais (Leader)** | `26I-3271` | `@Awais-i263271` | Landing Page (`index.html`), About Us (`about.html`), Contact Us (`contact.html`), Repository Architecture & Branch Integration |
| **Ahmad Malik** | `26I-3290` | `@Ahmad-i263290` | End-to-End Checkout Flow (`checkout.html`, `order-confirmation.html`, `order-tracking.html`) |
| **Ahmer Abdullah** | `26I-3289` | `@i263289-web` | Reviews (`reviews.html`), Special Deals (`special-deals.html`), Shopping Cart (`cart.html`) & Visual/Image Assets |
| **Attique Malik** | `26I-3288` | `@malik123969` | Rice & Curry (`rice-curry.html`), Sides & Add-ons (`sides-addon.html`), Tandoor & Bread (`tandoor-bread.html`) |
| **Wajeeha Chaudhary** | `26I-3304` | `@Wajeeha-Chaudhary-26I-3304` | Menu (`menu.html`), Chinese Items (`chinese.html`), Desi Items (`desi.html`), Desi Cuisine (`desi-cuisine.html`) |


---

## 8. Academic Integrity & AI Attribution Notice
In compliance with course guidelines regarding the transparent and responsible use of generative AI tools:

* **Visual Assets & Photography:** Select hero banners, promotional deal graphics, and dish images used across *The Flavour Lounge* prototype were generated using AI image generation tools strictly for academic and visual demonstration purposes.

* **AI-Assisted Code & Development:** Generative AI Antigravity CLI tools were utilized as a development assistant for boilerplate generation, debugging, and code refactoring. Gemini Used for project understanding and prompt generating as Antigravity has limited token. All system architecture, UI/UX customization, cross-page integration, Git branch management, and final testing were directed, reviewed, and implemented by **SE-B Group 11**.