# Sukhi Kitchen — Cloud Kitchen Website

A menu-showcase website for a cloud kitchen. Orders are taken via WhatsApp/call in v1.
Built to scale into full online ordering + payments without a rewrite.

## Stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express (serves menu data via API — not used by frontend yet in v1, but wired up and ready)
- **Database:** MongoDB (included in docker-compose, unused in v1)
- **Containerization:** Docker + Docker Compose (identical setup locally, on Railway/Render, or on AWS later)
- **v1 Hosting:** GitHub Pages (frontend only, free, static)

## Project structure

```
cloud-kitchen/
├── frontend/          React + Vite + Tailwind app
├── backend/           Express API (menu endpoint), ready but idle in v1
├── docker-compose.yml Orchestrates frontend + backend + mongo
└── .github/workflows/ Auto-deploy frontend to GitHub Pages
```

## Running locally (frontend only — this is all v1 needs)

```bash
cd frontend
npm install
npm run dev
```

Visit http://localhost:5173

## Running the full stack (backend + mongo, for when you enhance later)

```bash
docker compose up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:4000/api/menu
- MongoDB: localhost:27017 (not used by any code yet)

## Deploying v1 to GitHub Pages

1. Push this repo to GitHub.
2. In repo Settings → Pages, set source to "GitHub Actions".
3. Edit `frontend/vite.config.js` — set `base: '/<your-repo-name>/'`.
4. Push to `main` — the included workflow (`.github/workflows/deploy.yml`) builds and publishes automatically.

## Roadmap (when you're ready to enhance)

1. Point frontend at `backend`'s `/api/menu` instead of the local JSON file.
2. Add MongoDB models for menu items, orders, customers.
3. Add cart + checkout flow in the frontend.
4. Add Razorpay/Stripe for payments.
5. Add an admin panel for managing menu/orders.
6. Move deployment from GitHub Pages + Railway/Render to AWS (ECS/EC2) using the same docker-compose file as a starting point.
