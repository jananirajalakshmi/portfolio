# Janani T — Portfolio

A recruiter-focused personal portfolio built with React, Vite, and Tailwind CSS, generated from the resume content only.

## Run locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview   # optional, serves the production build locally
```

## Placeholders to replace

All resume content lives in one file: `src/data/resumeData.js`. Open it and replace:

| Placeholder | Where | Replace with |
|---|---|---|
| `YOUR_LINKEDIN_URL` | `profile.linkedin` | Your LinkedIn profile URL |
| `YOUR_GITHUB_URL` | `profile.github`, each project's `github` | Your GitHub profile / repo URLs |
| `YOUR_RESUME_URL` | `profile.resumeUrl` | Path to your resume PDF (see below) |
| `YOUR_PROJECT_URL` | each project's `demo` | Live demo link, if you have one — otherwise delete the "Live Demo" link in `src/components/Projects.jsx` |

Certification credential links are `null` by default (none were on the resume). Add a URL string to any `certifications[i].link` entry once you have one.

## Adding your resume PDF

1. Place your resume file at `public/resume.pdf`.
2. Set `resumeUrl: '/resume.pdf'` in `src/data/resumeData.js`.

## Adding project screenshots

The project cards currently use text-only cards (no placeholder images were invented). To add a screenshot:
1. Put the image in `src/assets/` (e.g. `src/assets/yatricare.png`).
2. Import it in `src/components/Projects.jsx` and render it inside the project card above the description.

## Connecting GitHub

Replace `YOUR_GITHUB_URL` in `src/data/resumeData.js` with your profile URL, e.g. `https://github.com/your-username`. For per-project repo links, use the individual repo URL instead.

## Connecting LinkedIn

Replace `YOUR_LINKEDIN_URL` with your public profile URL, e.g. `https://www.linkedin.com/in/your-handle`.

## The contact form

The form validates input client-side but is **not connected to a backend** (none was requested/available). To make it actually send messages, wire the `handleSubmit` function in `src/components/Contact.jsx` to a service such as Formspree, EmailJS, or your own API endpoint.

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```
Or: push this folder to a GitHub repo, go to vercel.com → New Project → import the repo. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.

## Deploying to Netlify

```bash
npm i -g netlify-cli
netlify deploy --build
```
Or: push to GitHub → netlify.com → Add new site → import from Git. Build command: `npm run build`. Publish directory: `dist`.

## Project structure

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Experience.jsx
│   ├── Projects.jsx
│   ├── Certifications.jsx
│   ├── Education.jsx
│   ├── Resume.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── BracketFrame.jsx   # signature corner-bracket motif, reused across cards
├── data/
│   └── resumeData.js      # single source of truth — all resume content
├── App.jsx
├── main.jsx
└── index.css
```
