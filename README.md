# Mushrifa Portfolio (Next.js)

Next.js (App Router + TypeScript) version of the DSE Portfolio website.
The design is identical: the original `style.css` is used as `app/globals.css`.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Contact form

The form uses [Web3Forms](https://web3forms.com). Copy `.env.example` to `.env.local`
and set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. Without a key the form runs in demo mode
(shows success, sends nothing).

## Structure

```
app/            layout, page, globals.css (original styles)
components/     Header, Footer, Lightbox, ContactForm, PortfolioApp (section switching)
components/sections/   Home, About, Services, Skills, Projects, WhyMe, Contact
lib/data.ts     All text content (edit your details here)
lib/validateEmail.ts
public/images/  Project and profile images
```
