# Dulce Tentaciones bakery website

A website for a small home bakery that takes orders for sweet breads, cakes, cupcakes and gelatin. I built it with Kayla Sison and Guillermo Ramirez.

Site: https://bakery-website-five-orpin.vercel.app

Visitors can look through the menu, read about the bakery, sign up for the newsletter and send an order request from the contact page.

The site is React with Vite. The menu comes from Sanity, so the owner can change items and prices without touching the code. Contact messages go through EmailJS and newsletter signups go through Brevo.

We also planned a Spanish version, but it is not built yet.

## Running it

```bash
cd my-react-app
npm install
npm run dev
```

The newsletter form needs a Brevo key in `my-react-app/.env` as `VITE_API_KEY`. Vite puts that key in the public build, so do not publish with a key that matters.

The Sanity menu editor is a separate project in `my-react-app/bakerywebsite`.
