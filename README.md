# UX उलटबाज़ी – Shopping Never Ends

## Run
Unzip and open `index.html` in a modern browser. No install, server or internet needed.
To publish, upload the files to GitHub Pages or Vercel.

## Screens
Home → Product Listing → Product Details → Cart → Checkout

## The five UX failures
| Failure | Where to see it |
|---|---|
| Poor navigation | Categories buried in nested menus; search at the very bottom; cart disguised as a bell; size hidden under "Reviews"; removal under "Delivery" |
| Inconsistent feedback | Add to Cart answers with a toast, a pop-up or a tiny tick in turn; filters vanish |
| Bad visual hierarchy | Huge prices, near-invisible discounts, uneven Add to Cart buttons, description above name |
| Unnecessary interactions | Three cart confirmations; product page needed to add or remove |
| Poor error prevention | Default "Surprise size"; stock shown late; address checked last; swapped button labels |

## Demo path
1. Home: press **Exit Store** (it opens the products).
2. Add an item, or open one: choose size under **Reviews**, quantity under **Buy**, press **Maybe Later**.
3. Press the bell, then **Continue Browsing** (this is checkout).
4. Choose instructions and address, confirm three times (**No, this is correct**), press **Do Not Order**.

Leaving checkout resets its selections. Total is shown in USD at a fixed demo rate of ₹85.

## Design explanation
UX उलटबाज़ी is a mock online store for gadgets, fashion, accessories and home items. It looks like a polished commercial site, with a consistent green and gold identity, but deliberately makes shopping harder than it should be. Categories hide inside unrelated menus, search sits at the bottom, and the cart looks like a notification bell. Button labels say the opposite of what they do, filters cancel each other, price sorting is alphabetical, and checkout demands three confirmations. Every problem is intentional and predictable, so the shopper can still finish a purchase. The project shows why clear labels, consistent feedback, visible information and early error prevention matter in good interface design.

## Disclosure
Built with AI assistance (Claude). Illustrations are inline SVG; no external assets, APIs or real data.
