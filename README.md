# PESONA Official Website

Website prototype for **PESONA** (Persatuan · Est. 2026), Sabah, Malaysia.

> **Status:** Static frontend prototype for review by the Majlis Tertinggi (MT).
> Forms show demo messages only. No membership, RSVP or admin data is sent or stored.
> Do not use this prototype to collect real personal information.

## Sections

| Section | What it shows |
|---|---|
| Home | Introduction, emblem and a latest-news bar |
| About | Background, vision and mission (pending MT approval) |
| Leadership | 6 MT positions and 18 EXCO portfolios |
| Branches | KIV, pending the Registrar of Societies (ROS) decision |
| Events | Event listing and RSVP pop-up |
| News & Gallery | News, bulletins and photos |
| Membership | Application form with declarations, subject to MT approval |
| Contact | Official email only |
| MT Admin | Sign-in and dashboard preview (footer link) |

MT positions: President, Deputy President, Secretary, Deputy Secretary, Treasurer and Deputy Treasurer.

## Project structure

```
pesona-website/
├── index.html                  Page shell loaded by Vite
├── src/
│   ├── main.jsx                React entry point
│   ├── App.jsx                 Page layout and pop-up state
│   ├── index.css               All site styles
│   ├── assets/
│   │   └── pesona-logo.webp    PESONA shield emblem (web-optimised)
│   ├── data/
│   │   └── content.js          Leaders, events, news, email: edit content here
│   └── components/             One file per section (Navbar, Hero, Leadership, ...)
├── docs/
│   └── PESONA_Website_System_Documentation.docx
├── .github/workflows/
│   └── deploy.yml              Builds and publishes to GitHub Pages on every push to main
├── vite.config.js
└── package.json
```

## Running locally

Needs [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended).

```bash
npm install      # first time only
npm run dev      # starts the site at http://localhost:5173/pesona-website/
```

Other commands:

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build locally
```

## Editing content

Most placeholder text lives in `src/data/content.js`. For example, to add a leader's name and photo,
put the photo in `src/assets/`, import it at the top of `content.js`, and fill in `name` and `photo`
for that position. The official email is set once in `officialEmail`.

## Publishing with GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main`. The workflow builds the site and publishes it.

The site will be available at `https://smozzle.github.io/pesona-website/`.
If the repository is renamed, update `base` in `vite.config.js` to match.

## Before launch

- Insert approved background, vision, mission and leadership details.
- Replace `pesona.official@example.com` with the official PESONA email.
- Update the page title with PESONA's full registered name.
- Connect forms and the admin panel to a secure backend with individual MT accounts, role-based access and audit logs.
- Publish membership fee details, payment instructions and a privacy notice.

See [`docs/PESONA_Website_System_Documentation.docx`](docs/PESONA_Website_System_Documentation.docx) for full requirements.

## Tech

React 19 and Vite, with plain CSS. No UI framework.
