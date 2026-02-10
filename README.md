# 💖 Interactive Valentine's Rizz Web App

A playful, interactive React application designed to ask that all-important question: "Will you be my Valentine?" This project features a "dodging" No button (impossible to click!), smooth image transitions, and a custom particle sysgittem that rains hearts upon a successful "Yes."

---

## ✨ Features

- The Unclickable "No" Button: Logic that detects mouse hover and teleports the button to a random position.

- Dynamic Heart System: A custom-built particle generator using requestAnimationFrame for high-performance animations.

- Smooth Transitions: Tailwind CSS animations and React state management handle the transition from the question to the success screen.

- Optimized Image Loading: Includes a loading "shimmer" state to prevent layout shift and ensure a smooth user experience.

---

## 🛠️ Tech Stack

- React.js (Functional Components & Hooks)

- Tailwind CSS (Styling & Animations)

- JavaScript (DOM Manipulation & Particle Physics)

---

## 🚀 Getting Started

- Clone the repository:

```
git clone https://github.com/mjclavillas/valentine.git
```

## Install dependencies:

```
npm install
```

## Run the app:

```
npm start
```

---

## 📂 Project Structure

- App.js: Contains the main logic for the button dodging and "yes" state.

- Hearts.js: The engine for the floating heart particles.

- index.css: Custom CSS for the heart shapes and global styles.

## 🌐 Live Demo

- You can view the live version of this app here: https://valentine-tawny-mu.vercel.app/
