# 🪙 Player Selection App

A modern React application where users can explore players, manage coins, and interact with dynamic UI using toast notifications.

---

## 🚀 Live Demo

🔗 Live Site: https://fake-bpl-project.netlify.app/
🔗 GitHub Repo: https://github.com/mdantormia1779-dev/bpl-project.git

---

## 🎯 Project Overview

This project is a React-based interactive application where users can:

* Browse player data
* Spend coins to select players
* See real-time coin updates
* Get notifications using toast messages

It focuses on async data handling and user interaction.

---

## ✨ Features

* 🔹 Load player data from local JSON
* 🔹 Coin management system
* 🔹 Real-time UI update when coins change
* 🔹 Toast notifications (react-toastify)
* 🔹 Loading spinner using Suspense
* 🔹 Clean and responsive UI

---

## 📌 Components Included

* 🧭 Navbar (shows available coins)
* 🎯 Banner
* 🧑‍🤝‍🧑 Project (player list & interaction)
* 🔔 Toast Notification System
* 🔚 Footer

---

## 🧠 Core Concepts Used

* React Components
* useState Hook
* useMemo Hook
* Suspense (loading fallback)
* Async Data Fetching (fetch API)
* Toast Notifications

---

## 📂 Project Structure

```id="2k7d9q"
src/
│── Components/
│   ├── Navbar/
│   ├── Banner/
│   ├── Project/
│   ├── Footer/
│
│── App.jsx
│── App.css
│── data.json
```

---

## ⚙️ How It Works

* Data is fetched from `data.json`
* Stored using `useMemo` as `playerPromise`
* Passed to `Project` component
* Users can spend coins to select players
* Coin balance updates dynamically
* Toast shows success/error messages

---

## 🛠️ Tech Stack

* React.js
* JavaScript (ES6)
* Tailwind CSS / DaisyUI
* React Toastify
* Fetch API

---

## 🧑‍💻 How to Use

### 1️⃣ Clone the Repository

```bash id="3xk9pq"
git clone https://github.com/mdantormia1779-dev/bpl-project.git
cd your-repo-name
```

### 2️⃣ Install Dependencies

```bash id="v9m2lx"
npm install
```

### 3️⃣ Run the Project

```bash id="g4n8ds"
npm run dev
```

### 4️⃣ Open in Browser

```id="c1q7zr"
http://localhost:5173
```

---

## 📖 How to Use the App

### 🧑 Players Section

* Shows all players
* Each player has a cost

### 🪙 Coin System

* Initial coin: **500000**
* Selecting player reduces coins
* UI updates instantly

### 🔔 Notifications

* Success → Player selected
* Error → Not enough coins

---

## 🔄 Data Source

```id="z8p3nk"
/public/data.json
```

---

## ⚠️ Important Notes

* Make sure `data.json` is inside **public folder**
* Do not reload too frequently (state resets)
* ToastContainer must be included

---

## 🧪 Example Flow

1. Open app
2. See available coins
3. Browse players
4. Select a player
5. Coins decrease
6. Toast notification appears

---

## 👨‍💻 Author

**Md Antor Mia**

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
