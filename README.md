# Smart City - Fullstack Project

## What this contains
- Node.js + Express backend
- EJS template engine with partials (header/footer)
- MongoDB via Mongoose (Events, News, Contacts)
- REST API routes + Admin pages for CRUD
- Frontend JSON-driven pages `/events` and `/news`
- OOP example in `public/js/oop.js`
- Nodemon dev script

## Setup
1. Clone repo
2. `npm install`
3. Copy `.env.example` to `.env` and set `MONGODB_URI`
4. Ensure MongoDB is running locally or provide remote connection string
5. Optionally run seed data: `npm run seed`
6. Start dev server: `npm run dev`
7. Open `http://localhost:3000`

## Admin
- Admin pages are available under `/admin/events`, `/admin/news`, `/admin/contacts` for CRUD via forms.
