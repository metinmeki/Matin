# Metin Meki Portfolio

My personal portfolio website, built with React. It shows my projects, certificates, skills and resume, and has a small admin page for editing the content.

## Tech stack

- React 18 (Create React App) and React Router
- React Bootstrap and MUI
- Express and Multer for the admin API

## Setup

You need Node.js and npm.

```bash
git clone https://github.com/metinmeki/Matin.git
cd Matin
npm ci --legacy-peer-deps
cp .env.example .env
npm start
```

Open http://localhost:3000/Metin_meki.

`--legacy-peer-deps` is needed because some packages do not list React 18 as a supported version.

The contact form needs a free access key from [web3forms.com](https://web3forms.com). Put it in `.env` as `REACT_APP_WEB3FORMS_ACCESS_KEY`. The rest of the site works without it.

## Commands

| Command | What it does |
|---|---|
| `npm start` | Runs the site and the admin API for development |
| `npm test` | Runs the tests |
| `npm run build` | Builds the site into `build/` |
| `node server/index.js` | Runs the admin API alone, for production |

## Project structure

| Path | Content |
|---|---|
| `src/pages/` | Main pages: home, projects, certificates, resume |
| `src/components/` | Shared parts of the pages |
| `src/data/` | Projects, certificates and social links (JSON) |
| `src/admin/` | Admin page |
| `server/` | Admin API |
| `notebooks/`, `ResNet101-2.ipynb` | Machine learning notebooks |

## Admin page

The admin page is at `/#/admin`. It edits the projects, certificates and social links, and uploads images.

**The admin API does not check passwords itself.** In production, keep it behind a web server that asks for a login on `/api/admin/`, for example Nginx with `auth_basic`.

The API listens on `127.0.0.1` only. These optional settings change its defaults:

| Variable | Default |
|---|---|
| `PORT` | `5177` |
| `DATA_DIR` | `runtime-data/` |
| `UPLOADS_DIR` | `uploads/images/` |
