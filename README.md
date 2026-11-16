# Rick Cabugnason — BSIT Software Development Portfolio

A clean, responsive portfolio built with **React 19**, **TypeScript**, **Vite**, and **Tailwind CSS v4**, showcasing software development projects, cloud deployments, automation work, and remote operations experience.

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages CI/CD pipeline
├── public/                        # Static assets (favicon)
├── src/
│   ├── components/                # Modular UI sections (Header, Hero, Projects, Experience, Skills, Footer)
│   ├── data/portfolio.ts          # Centralized portfolio content & profile data
│   ├── types/portfolio.ts         # TypeScript interfaces
│   ├── App.tsx                    # Root application layout
│   ├── index.css                  # Global styles & Tailwind CSS v4 theme
│   └── main.tsx                   # React entrypoint
├── index.html                     # HTML shell
├── package.json                   # Scripts & dependencies
└── vite.config.ts                 # Vite configuration
```

## Local Development

```bash
pnpm install
pnpm dev
```

### Verification

```bash
pnpm typecheck
pnpm build
```

## Deployment (GitHub Pages)

This repository includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) that automatically typechecks, builds, and deploys the site to GitHub Pages whenever changes are pushed to `main`.

To enable it on GitHub:
1. Open **Settings → Pages** in the repository.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
