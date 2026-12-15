# 🥄 Spoonful – MERN Recipe Sharing App

A full-stack recipe sharing platform built with **MongoDB, Express, React (Vite) and Node.js**.

## Features
- JWT auth (register / login), passwords hashed with bcrypt
- Create, edit, delete your own recipes (image URL, category, difficulty, time, servings, ingredients, steps)
- Search by dish or ingredient, filter by category, sort by newest / most loved / quickest
- Like recipes, comment on recipes
- Interactive ingredient checklist with progress bar
- Animated gradient hero, floating emojis, skeleton loaders, responsive layout

## Structure
```
recipe-share/
├── package.json        # root scripts (runs both apps)
├── server/             # Express + Mongoose API
│   ├── index.js
│   ├── seed.js
│   ├── models/         # User, Recipe
│   ├── middleware/     # JWT auth
│   └── routes/         # /api/auth, /api/recipes
└── client/             # React + Vite UI
    └── src/            # pages, components, context, styles.css
```

## Run it
Requirements: Node 18+ and MongoDB running locally (or a MongoDB Atlas URI).

```bash
npm run install:all                       # install root, server and client deps
cp server/.env.example server/.env        # then edit MONGO_URI / JWT_SECRET if needed
npm run seed                              # optional: 6 demo recipes + demo user
npm run dev                               # API on :5000, UI on :5173
```

Open http://localhost:5173. Demo login after seeding: `chef@demo.com` / `password123`.

## Deploy on Vercel

The Vercel configuration builds the client and serves the Express API as a serverless function. Before deploying, add `MONGO_URI` (a hosted MongoDB connection string) and a unique `JWT_SECRET` in the Vercel project’s Environment Variables. Do not use the example or development secrets in production. Local `.env` files are excluded from deployment.

Deploy from the project root with `vercel --prod`. If you add or change environment variables later, redeploy for them to take effect.

## API
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | – | Create account |
| POST | /api/auth/login | – | Log in |
| GET | /api/auth/me | ✔ | Current user |
| GET | /api/recipes?q=&category=&sort= | – | List / search |
| GET | /api/recipes/:id | – | Recipe detail |
| POST | /api/recipes | ✔ | Create |
| PUT | /api/recipes/:id | owner | Update |
| DELETE | /api/recipes/:id | owner | Delete |
| POST | /api/recipes/:id/like | ✔ | Toggle like |
| POST | /api/recipes/:id/comments | ✔ | Add comment |

## Ideas to extend
Image uploads (Multer + Cloudinary), bookmarks, ratings, user profiles, pagination, dark mode.
