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
├── index.html                 Page structure, styles and prototype interactions
├── assets/
│   └── pesona-logo.webp       PESONA shield emblem (web-optimised)
├── docs/
│   └── PESONA_Website_System_Documentation.docx
├── .nojekyll                  Serves files as-is on GitHub Pages
└── README.md
```

## Running locally

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Publishing with GitHub Pages

1. Go to **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.

The site will be available at `https://<username>.github.io/pesona-website/`.

## Before launch

- Insert approved background, vision, mission and leadership details.
- Replace `pesona.official@example.com` with the official PESONA email.
- Update the page title with PESONA's full registered name.
- Connect forms and the admin panel to a secure backend with individual MT accounts, role-based access and audit logs.
- Publish membership fee details, payment instructions and a privacy notice.

See [`docs/PESONA_Website_System_Documentation.docx`](docs/PESONA_Website_System_Documentation.docx) for full requirements.

## Tech

HTML, CSS and vanilla JavaScript. No frameworks or dependencies.
