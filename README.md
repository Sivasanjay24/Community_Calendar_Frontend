# Community Calendar: Frontend

A web app for finding and submitting local events. Admins review each submission before it appears on the calendar.

## Features

- Monthly calendar and "Coming up" list
- Search and category filters
- Event submission form
- Password-protected admin review page

## Screenshots

### Calendar
![Calendar page](screenshots/home.png)

### Submit an event
![Event form](screenshots/submit.png)

### Admin login
![Admin login](screenshots/login.png)

### Pending events
![Pending events](screenshots/pending.png)

## Tech stack

React 19, Vite, React Router, FullCalendar, Axios

## Getting started

You need Node.js 18 or newer and the [backend](https://github.com/Sivasanjay24/Community_Calendar_Backend).

```bash
git clone https://github.com/Sivasanjay24/Community_Calendar_Frontend.git
cd Community_Calendar_Frontend
npm install
npm run dev
```

Open http://localhost:5173.

To use a local backend, create `.env.local`:

```
VITE_API_URL=http://localhost:3001
```

Without it, the app uses the deployed backend. Restart the dev server after changing this file.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the build |
| `npm run lint` | Check the code |
