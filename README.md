# Study Focus Tracker

A full-stack productivity app for students — plan tasks, then measure how focused you actually stayed while working on them.

## What it does

- Users register/login with secure authentication (JWT + bcrypt password hashing)
- Create and manage study tasks (add, complete, delete)
- Start a "Study Session" and track it with a companion Chrome extension
- The extension detects time spent on Instagram during an active session
- A dashboard visualizes focused vs. distracted time per session, with charts and history

## Architecture

**How the pieces connect:**
1. User logs in via the React app → receives a JWT token
2. Token is pasted into the Chrome extension (stored via `chrome.storage.local`)
3. Extension calls the backend to start/end a study session, tracking active-tab time via `chrome.tabs.query`
4. Session data (start time, end time, distraction seconds) is stored in MongoDB
5. The React dashboard fetches session history and renders it as a bar chart

## Tech Stack

- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt
- **Frontend:** React, Vite, React Router, Axios, Recharts
- **Extension:** Chrome Extension Manifest V3, Chrome Tabs & Storage APIs

## Setup

### Backend
```bash
cd backend
npm install
# create a .env file based on .env.example
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Extension
1. Go to `chrome://extensions`
2. Enable Developer Mode
3. Click "Load unpacked" and select the `extension` folder

## Known limitations / future improvements

- Sessions aren't auto-closed if the browser closes mid-session — planned fix: a scheduled job (`node-cron`) that closes stale sessions past a threshold
- Currently tracks only Instagram; could be extended to a configurable list of distracting sites
- Extension requires manual token paste; could add a proper login flow inside the popup
