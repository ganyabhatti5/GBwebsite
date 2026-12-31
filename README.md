# GB Overseas FZ-LLC Website

Official website for **GB Overseas FZ-LLC** — built with clean, zero-dependency HTML, modular CSS, and vanilla JavaScript. Works directly in any browser or on static hosts such as GitHub Pages, Netlify, or Vercel with no build step required.

## Structure

```text
.
├── index.html                  # Main page (Hero, Services, Solutions, About, Contact, Footer, Modals)
├── styles/
│   ├── reset.css               # Modern CSS reset
│   ├── tokens.css              # Design tokens (brand red palette, typography)
│   └── main.css                # Layout, components, widgets, and responsive styles
├── scripts/
│   ├── assistant-config.js     # Editable AI assistant knowledge base & contact details
│   ├── services-data.js        # Editable catalog of all 10 licensed services
│   └── main.js                 # Sticky header, filters, service requests, contact form & AI chat
├── assets/
│   └── images/
│       ├── gb-logo-mark.png        # Full-color transparent GB monogram
│       ├── gb-logo-mark-white.png  # White transparent GB monogram
│       └── hero-dubai.jpg          # Hero background skyline photo
└── .gitignore
```

## Features

- **Hero & Sticky Navigation** — Transparent header over the skyline that transitions to deep logo red (`#8D1A17`) on scroll, with responsive mobile navigation.
- **Our Expertise (`#services`)** — 2×2 overview of the 4 core business areas (Business & PR Services, General Trading, Commercial Brokerage, Marketing & Social Media).
- **Request a Service (`#solutions`)** — Filterable catalog of all 10 services with a pre-filled **Raise a Service Request** modal and client-side **My Requests** tracker (`localStorage`).
- **About & Contact (`#about`, `#contact`)** — Company overview, office locations (Ajman, Abu Dhabi, Dubai), clickable phone numbers, and an underline contact form with country-code picker.
- **Custom AI Assistant** — Built-in company concierge with quick-action chips, keyword responses, and a 4-step consultation booking flow (zero API keys required).

## Previewing Locally

Open `index.html` directly in your browser, or serve the folder with any static HTTP server:

```bash
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Customizing

- **Colors & fonts:** Edit `styles/tokens.css`.
- **Services catalog:** Edit `scripts/services-data.js`.
- **AI assistant replies & contact info:** Edit `scripts/assistant-config.js`.
