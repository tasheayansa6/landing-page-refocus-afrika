# Refocus Africa — Ethiopian Youth AI Empowerment Initiative

Public landing page and registration experience for the 30-Day AI Literacy & Social Media Content Creation Program.

## Stack

- **React 19** with **Vite 6**
- **React Router 7** with file-based page routing
- **Tailwind CSS 3** (compiled through PostCSS — no CDN or runtime config)
- **Prettier** for consistent formatting
- Deployed as a static SPA on Netlify or Vercel

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5174`.

### Scripts

| Script                 | Purpose                                 |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the Vite dev server               |
| `npm run build`        | Create the production build in `dist/`  |
| `npm run preview`      | Preview the production build locally    |
| `npm run format`       | Format the project with Prettier        |
| `npm run format:check` | Verify formatting without writing files |

## Routes

| Route       | Page                           |
| ----------- | ------------------------------ |
| `/`         | Public landing page            |
| `/register` | Dedicated cohort registration  |
| `/admin`    | Hidden registrations dashboard |
| `*`         | 404 page                       |

Routing is **file-based**: every file in `src/pages/` becomes a route automatically
(`index.jsx` → `/`, `register.jsx` → `/register`, `404.jsx` → the catch-all).
Add a new page by creating a file in that folder.

## Project structure

```text
src/
├── components/
│   ├── admin/          Admin login and registrations table
│   ├── home/           Landing page sections (hero, curriculum, pathways…)
│   ├── layout/         Shared shell, header, footer, banner, error pages
│   └── register/       Cohort registration form
├── data/
│   └── site.js         Navigation, registration URL, pathway content
├── pages/              File-based routes
├── services/
│   └── adminApi.js     Admin authentication and registrations API
├── styles/
│   └── index.css       Tailwind entry point and base styles
├── main.jsx            React entry point
└── router.jsx          File-based route registry
public/
├── video.mp4           Landing page hero video
└── profile-person.png  Profile asset
```

## Admin dashboard

The admin area is intentionally unlinked from the public navigation. It calls:

- `POST {API_BASE}/api/admin/login`
- `GET {API_BASE}/api/admin/registrations` with an `x-admin-key` header

The API base URL defaults to `http://localhost:5000` and can be overridden with:

```bash
VITE_API_BASE_URL=https://api.example.com
```

## Deployment

Build with `npm run build` and publish `dist/`. Both `netlify.toml` and
`vercel.json` include SPA rewrites so client-side routes resolve correctly.

## Content updates

- Navigation labels and the registration link: `src/data/site.js`
- Landing sections: `src/components/home/`
- Registration form fields: `src/components/register/RegistrationForm.jsx`
- Design tokens (colours, spacing, typography): `tailwind.config.js`
