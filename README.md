# 🏠 House Price Predictor

A full-stack web app that predicts house prices based on number of bedrooms, bathrooms, and square footage. Built with a Node.js/Express backend and a responsive HTML/Bootstrap/jQuery frontend.

**Live demo:** [house-price-predictor-pied.vercel.app](https://house-price-predictor-pied.vercel.app)

---

## 🚀 Features

- Predicts house price from bedrooms, bathrooms, and square footage
- Sign In / Sign Out flow (demo-only, see note below)
- Responsive UI styled with Bootstrap 5
- Random house image on each visit, refreshed every 10 seconds
- Animated price reveal in a modal popup

---

## 🔑 Demo Login

This app includes a simple client-side sign-in gate before you can request a prediction:

```
Username: admin
Password: password
```

> ⚠️ **Note:** This authentication is for demo purposes only. Credentials are hardcoded in the frontend JavaScript and are not securely stored or verified — do not use this pattern for a real production app.

---

## 🛠 Tech Stack

- **Frontend:** HTML5, CSS3 (Bootstrap 5), JavaScript, jQuery
- **Backend:** Node.js, Express.js, CORS
- **Hosting:** Vercel (serverless function + static hosting)

---

## 📊 How Prediction Works

The `/predict` endpoint currently uses a simple weighted formula (not a trained ML model):

```
price = 50000 + (bedrooms × 10000) + (bathrooms × 5000) + (sqft × 50)
```

This is a placeholder for demonstration. Swapping in a real trained regression model (e.g. via a `.pkl` file and a Python microservice) would make predictions data-driven.

---

## 📦 Running Locally

```bash
git clone https://github.com/samarssj/house-price-predictor.git
cd house-price-predictor
npm install
npm start
```

Then visit:

```
http://localhost:3000
```

---

## ☁️ Deployment

This project is configured to deploy on **Vercel** out of the box via `vercel.json`:

- `index.html` is served as a static asset
- `/predict` requests are routed to the Express serverless function (`server.js`)

To deploy your own copy:

1. Push this repo to GitHub
2. Import it into [Vercel](https://vercel.com)
3. Deploy — no additional configuration needed

It can also run on any standard Node host (Render, Railway, etc.) using:

```bash
npm install
npm start
```

---

## 📂 Project Structure

```
├── index.html       # Frontend UI
├── server.js        # Express server + /predict API
├── vercel.json       # Vercel routing/build config
├── package.json
└── README.md
```
