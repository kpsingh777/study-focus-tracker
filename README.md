# Study Focus Tracker

A full-stack productivity application that helps students plan study tasks and understand how their time is divided between focused work and distractions.

## Features

- Register and log in using JWT authentication and bcrypt password hashing.
- Create, complete, and delete study tasks.
- Start and end study sessions.
- Use a companion Chrome extension to track active-tab time during a session.
- Track time spent on Instagram while a study session is active.
- View focused and distracted time through a React dashboard with charts and session history.

## Architecture

```text
React frontend
   |  login / tasks / dashboard requests
   v
Node.js + Express API
   |  JWT authentication and session endpoints
   v
MongoDB

Chrome extension (Manifest V3)
   |  session requests and active-tab tracking
   +--------------------------> Express API
                                      |
                                      v
                                  MongoDB
                                      |
                                      v
                              React dashboard
```

### Main components

- **Frontend:** React, Vite, React Router, Axios, Recharts.
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, bcrypt.
- **Browser extension:** Chrome Extension Manifest V3, Tabs API, Storage API.

## Run locally

### 1. Clone the repository

```bash
git clone https://github.com/kpsingh777/study-focus-tracker.git
cd study-focus-tracker
```

### 2. Start the backend

```bash
cd backend
npm install
```

Create a `.env` file using the keys documented in `.env.example`, then start the backend:

```bash
npm run dev
```

### 3. Start the frontend

In a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

### 4. Load the Chrome extension

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Select **Load unpacked**.
4. Choose the repository's `extension` directory.

## Current limitations

- A session may remain open if the browser closes unexpectedly. A scheduled cleanup job is a possible improvement.
- Instagram is currently the tracked distraction site; the list could be made configurable.
- The extension currently requires the JWT to be entered manually. An extension-side login flow would improve usability.

## Engineering concepts demonstrated

- REST API design and frontend/backend integration.
- JWT-based authentication and password hashing.
- MongoDB persistence and session tracking.
- Browser extension integration.
- Dashboard data visualisation.

---
Built to explore full-stack development and browser-based activity tracking.
