# 🏙️ SmartCity – Urban Management Platform

A React app (Create React App) to manage city public services, infrastructure, amenities, issues and feedback.

---

## 🚀 Run Locally

```bash
npm install
npm start
```
Opens at **http://localhost:3000**

---

## 🔑 Demo Credentials (shown on login screen)

| Role  | Username | Password  |
|-------|----------|-----------|
| Admin | `admin`  | `admin123`|
| User  | `user`   | `user123` |

---

## 📤 Push to GitHub (3 commands)

```bash
git init
git add .
git commit -m "SmartCity app"
```
Then create a repo on GitHub and run:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## 📁 Project Structure

```
smart-city/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── styles.css          ← Global CSS
│   ├── components/
│   │   ├── Badge.js            ← Status badge
│   │   ├── Modal.js            ← Modal + form helpers
│   │   ├── Navbar.js           ← Top navigation
│   │   ├── Notification.js     ← Toast alerts
│   │   └── Sidebar.js          ← Role-aware sidebar
│   ├── context/
│   │   ├── AuthContext.js      ← Auth state
│   │   └── CityContext.js      ← City data state
│   ├── hooks/
│   │   ├── useModal.js         ← Modal state logic
│   │   └── useNotification.js  ← Toast logic
│   ├── pages/
│   │   ├── LoginPage.js
│   │   ├── DashboardPage.js
│   │   ├── ServicesPage.js
│   │   ├── InfrastructurePage.js
│   │   ├── AmenitiesPage.js
│   │   ├── IssuesPage.js
│   │   └── FeedbackPage.js
│   ├── services/
│   │   ├── authService.js      ← Login logic
│   │   └── cityService.js      ← CRUD operations
│   ├── utils/
│   │   ├── constants.js        ← Seed data & config
│   │   └── helpers.js          ← Utility functions
│   ├── App.js                  ← Root + page routing
│   └── index.js                ← ReactDOM entry point
├── .gitignore
├── package.json
└── README.md
```
