# ShopNest — Marketplace Demo

A complete front-end marketplace in a single HTML file: catalogue with
categories and search, product pages with reviews, cart and checkout,
wishlist, buyer/seller accounts, seller listings, and an admin approval
queue. Dark warm interface, no build step, no backend.

> **Demo — read this first.** Everything runs in your browser and is
> stored in `localStorage`: accounts, products, orders and reviews never
> leave the device, checkout takes no payment and ships nothing, and the
> email "OTP" is printed to the browser console. Passwords are stored in
> plain text locally, so **never use a real password here**. The seeded
> catalogue and reviews are sample data, labelled as demo in the UI.

## Features

- **Shop** — 8 seeded demo products across Electronics, Fashion, Home &
  Garden, Sports and Books; category filter, keyword search, product
  detail with quantity, savings and star ratings.
- **Cart & checkout** — quantity controls, 8% tax summary, demo order
  history (the saved order total matches the cart total, tax included).
- **Reviews** — star rating, replies, seller badge on seller replies;
  product rating recomputes from its reviews.
- **Accounts** — register with a console-delivered OTP, sign in, profile,
  order history, password change (all local, see the demo note above).
- **Seller flow** — list products with image uploads; non-admin listings
  go to a pending queue instead of going live immediately.
- **Admin panel** — approve/reject pending listings and see submission
  notifications. There is no hardcoded admin password: register the
  owner email (the seller of the seeded demo products) in your own
  browser and that local account is the admin of your demo data.

## Run it

Open `index.html` (or the identical `main.html` entry point) in a
browser, or serve the folder:

```bash
npm run serve   # python3 -m http.server 8000 → http://localhost:8000
```

## Validate

```bash
npm run check   # entry points in sync, script parses, ids/handlers resolve,
                # no hardcoded credential, no blue/white backgrounds
```

## Structure

```
index.html            the whole app (markup, styles, script)
main.html             identical entry point, kept in sync by validation
scripts/validate.mjs  static validation, no dependencies
```

## Author

**Ahmed Farag** — [@bashmohandes-ahmed](https://github.com/bashmohandes-ahmed)

## License

[MIT](LICENSE)
