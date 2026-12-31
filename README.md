# Dulce Tentaciones bakery website

A website for a small home bakery that takes orders for sweet breads, cakes, cupcakes and gelatin. I built it with Kayla Sison and Guillermo Ramirez.

Site: https://bakery-website-five-orpin.vercel.app

![The home page, the order form and the Spanish home page on a phone](docs/phone.png)

Visitors can look through the menu, read about the bakery, sign up for the newsletter and send an order request. The order form asks what they want, for how many people and when they will pick it up, so the owner does not have to write back for the basics. Nothing is charged, and the owner confirms each order by email.

The site is React with Vite. The menu comes from Sanity, so the owner can change items and prices without touching the code. Contact messages go through EmailJS and newsletter signups go through a small server function in `my-react-app/api` that talks to Brevo.

The site is in English and Spanish. Almost all the text is in `my-react-app/src/text`, one file per language, and a test checks that neither file is missing a line. Menu items can have a Spanish name and description in Sanity, and show in English until they do. The privacy page is only in English for now.

## Running it

```bash
cd my-react-app
npm install
npm run dev
```

Newsletter signups do not work with that command. To try them, put these two lines in `my-react-app/.env` and run `npx vercel dev` from the top folder of the repo instead.

```
BREVO_API_KEY=your Brevo key
VERCEL_PROJECT_PRODUCTION_URL=bakery-website-five-orpin.vercel.app
```

The link in the confirmation email goes to the address on the second line. A signup you try this way is real, so use your own email. On Vercel, set only `BREVO_API_KEY` in the project settings and keep system environment variables turned on, which fills in the other one. The key stays on the server and never reaches the browser.

`npm test` checks the newsletter function, the order message and the two languages, and `npm run lint` checks the code style.

The Sanity menu editor is a separate project in `my-react-app/bakerywebsite`.
