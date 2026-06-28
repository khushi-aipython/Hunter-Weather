# 🌦️ Hunter Weather

A clean and responsive weather application built using **HTML, CSS, and JavaScript** that fetches real time weather data from the OpenWeather API.

This project was built to understand how APIs work, how asynchronous JavaScript (`async/await`) behaves, and how to design applications using a state driven approach instead of directly manipulating the UI.

---

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Displays current temperature (°C)
- 🥵 Shows "Feels Like" temperature
- 💧 Displays humidity
- 🌬️ Displays wind speed
- 🖼️ Dynamic weather icon from the API
- ⏳ Loading spinner while fetching data
- ❌ Error handling for invalid city names
- 🎨 Responsive dark themed UI

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- OpenWeather API

---

## 📚 What I Learned

While building this project, I learned:

- Working with REST APIs
- Reading API documentation
- Using `fetch()`
- Understanding `async` / `await`
- Parsing JSON responses
- DOM manipulation
- State management
- Input validation
- Separating application logic from UI
- Designing reusable functions with a single responsibility

---

## 🧠 Project Flow

```text
User searches a city
        │
        ▼
Read Input
        │
        ▼
Validate Input
        │
        ▼
Show Loader
        │
        ▼
Fetch Weather Data
        │
        ▼
Store API Response
        │
        ▼
Hide Loader
        │
        ▼
Display Weather
        │
        ▼
Show Error (if request fails)
```

---

## 📁 Project Structure

```
Hunter-Weather/
│
├── index.html
├── Weather.css
├── Weather.js
└── README.md
```

---

## 🚀 Future Improvements

- 5-Day Weather Forecast
- Search history
- Current location weather
- Dark / Light mode
- Better mobile responsiveness
- Weather animations

---

## 🔑 API

This project uses the OpenWeather API.

> **Note:** The API key is not included in this repository. Create your own free API key and add it to the JavaScript file before running the project.

---

## 📸 Screenshot

![Hunter-Weather Screenshot](assets/Hunter-Weather-API-Auth.png)

---

## 👨‍💻 Author

**Khushi Sharma**

Learning JavaScript by building real projects from scratch and focusing on software engineering fundamentals.