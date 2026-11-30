# AI Log — Day 2

**Student:** Muhammad Attique Malik  
**Roll Number:** i263288  
**Project:** The Flavour Lounge — Member 3  
**Date:** 29 November 2026

## Work Completed

### Prompt 1 — Implement the three menu pages and shared Member 3 files

**Prompt summary:** I asked the AI to implement these five files only: `pages/rice-curry.html`, `pages/tandoor-breads.html`, `pages/sides-addons.html`, `css/member3.css`, and `js/member3.js`. I required the Modern Dark Bistro theme, responsive layouts, category navigation, PKR prices, food cards, Add to Cart buttons, and Bootstrap toast feedback. I also instructed it not to modify shared files or perform Git operations.

**AI result:** The AI implemented all five Member 3 files. The pages contained six menu items each, shared styling, category filters, and cart integration through `window.FlavourCart.addItem()`.

**What I checked:** The AI reported static checks for required files, theme colours, script references, page links, and cart-related code. Actual browser testing had not yet been completed.

### Prompt 2 — Commit only the five Member 3 files

**Prompt summary:** I asked the AI to stage exactly the five Member 3 files, show the staged file list, and commit them with the message `Implement Member 3 pages, styles, and cart integration`. I prohibited fetching, merging, checking out, pushing, or modifying other files.

**AI result:** The AI reported that only the five specified files were staged and committed. The commit hash was `d8854f7`.

**What I checked:** The reported working tree was clean and the branch was `i263288`.

### Prompt 3 — Fetch and merge the approved shared branch

**Prompt summary:** I first asked the AI to fetch remote updates only, without changing my current branch or working files. After checking the fetch result, I instructed it to merge `origin/26i-3271` into `i263288`, only after confirming the current branch, and to stop if any unexpected conflict occurred.

**AI result:** The fetch succeeded. The merge was reported as successful with zero conflicts. The merge commit was `22aea24`, and the five Member 3 files were reported as intact.

**Reflection:** Keeping the Member 3 work committed before merging made it easier to protect my files while bringing in the shared website files.
