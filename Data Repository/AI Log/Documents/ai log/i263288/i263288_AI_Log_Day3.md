# AI Log — Day 3

**Student:** Muhammad Attique Malik  
**Roll Number:** i263288  
**Project:** The Flavour Lounge — Member 3  
**Date:** 30 November 2026

## Work Completed

### Prompt 1 — Perform a read-only integration audit

**Prompt summary:** I asked the AI to audit all three Member 3 pages without modifying files or performing Git operations. The checks included relative file paths, navbar/footer, all six theme colours, dish data, category filters, Add to Cart, cart badge, Bootstrap toast, internal links, JavaScript errors, and duplicate event listeners.

**AI result:** The static audit passed the main Member 3 integration checks. It also identified links to some team pages that were not yet present in the local workspace, including `menu.html`, `about.html`, and `contact.html`.

**What I checked:** The audit was static inspection only. It did not prove that the pages worked in a real browser.

### Prompt 2 — Check whether browser testing was available

**Prompt summary:** I asked the AI to check for a browser testing tool and, if available, test all three local pages for rendering, navigation, filters, Add to Cart, cart badge updates, toast behaviour, localStorage persistence, and desktop/mobile layouts. I instructed it not to modify files or perform Git operations.

**AI result:** The AI reported that interactive browser automation was unavailable in the environment. It provided manual testing steps using a local web server and browser developer tools.

**What I learned / checked:** The remaining interactive checks must be performed in a browser. The recommended manual checks include opening each page, testing every filter, adding products to the cart, checking the cart count and localStorage, and checking mobile responsiveness.

### Prompt 3 — Correct all 18 food images

**Prompt summary:** I asked the AI to inspect the 18 food images across Rice & Curry, Tandoor Breads, and Sides & Add-ons. Each photograph must match its exact dish. I required real food photographs, no repeated images, publicly accessible image URLs, and no changes to the site's existing design, text, prices, filters, search, or cart functionality.

**AI result:** The image-correction task was prepared with a dish-by-dish checklist. The requested image verification and replacement work still needs to be completed and checked individually.

**Reflection:** The main pages and their static integration checks are complete, but browser testing and verification of all 18 real food photographs remain important before calling the website fully tested.
