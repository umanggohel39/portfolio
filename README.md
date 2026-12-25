# Gohel Umang Portfolio

A responsive React portfolio for a MERN Stack Developer. It uses Vite, Bootstrap 5, and Bootstrap Icons.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`. Run the configured linter with `npm run lint`.

## Personalize

- Edit the name, bio, education, skills, project descriptions, contact details, and profile links in `src/data/portfolioData.js`.
- The portrait is `public/profile.jpeg`; set `profileImage` in `src/data/portfolioData.js` to change it.
- Replace each empty project `demoUrl` and `githubUrl` with its real public URL. Empty project links are hidden.
- The résumé PDF is `public/Gohel_Umang_Resume.pdf`; replace it with an updated PDF using the same filename, or update its links in `src/App.jsx`.
- The contact form uses `mailto:` and opens the visitor's configured email app. Add a form service if you need server-side submission.

## Before sharing

- Run `npm run build`, then deploy the generated `dist/` directory to a public static host. A `localhost` URL is only available on your computer.
- Add the real public demo and repository URLs for each project; do not submit placeholder links.
- Confirm the BCA completion status. The site currently mirrors the résumé's `Pursuing 2025` wording.
- No work experience is claimed. Keep personal details and skills accurate to your background.
