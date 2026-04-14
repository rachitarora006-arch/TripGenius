# ✈️ TripGenius — AI Travel Planner

A stunning, offline-capable travel planner powered by Google Gemini AI. Get personalized day-by-day itineraries, budget breakdowns, hotel suggestions, and local food spots — all tailored to your preferences.

![TripGenius](https://img.shields.io/badge/TripGenius-AI%20Travel%20Planner-blueviolet?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

- 🗺️ **40+ Curated Indian Destinations** — Mumbai, Delhi, Goa, Kerala, Jaipur, Varanasi, Darjeeling, Srinagar & more
- 🌍 **8 International Destinations** — Paris, Tokyo, Bali, Dubai, Bangkok, London, New York, Singapore
- 🤖 **Gemini AI Integration** — Add your API key for real-time AI data on ANY destination worldwide
- 📅 **Day-by-Day Itinerary** — Smart morning/afternoon/evening planning
- 💰 **Budget Breakdown** — Accommodation, food, transport & activities
- 🏨 **Hotel Recommendations** — Luxury, mid-range & budget options
- 🍽️ **Local Food Spots** — Real restaurants with specialties
- 🎒 **Packing Lists** — Destination-specific suggestions
- 🚨 **Emergency Info** — Police, ambulance, hospitals
- 💱 **Multi-Currency** — INR, USD, EUR, GBP, JPY & more
- 📱 **Fully Responsive** — Mobile, tablet & desktop
- 📄 **Export to TXT** — Download your trip plan

## 🚀 Quick Start

1. **Clone the repo:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/trip-planner.git
   cd trip-planner
   ```

2. **Set up your API key:**
   ```bash
   cp js/config.example.js js/config.js
   ```
   Open `js/config.js` and paste your Gemini API key in the `DEFAULT_API_KEY` field.  
   Get a free key at [Google AI Studio](https://aistudio.google.com/app/apikey).

3. **Open in browser:**
   Simply open `index.html` — no build tools or server needed!

> **Note:** The app works without an API key too! It uses 48 curated offline destinations. The API key enables real-time AI data for ANY destination worldwide.

## 🏗️ Project Structure

```
trip-planner/
├── index.html              # Main HTML page
├── css/
│   └── style.css           # Styles (dark theme, responsive)
├── js/
│   ├── config.example.js   # Config template (copy to config.js)
│   ├── config.js           # Your config with API key (gitignored)
│   ├── icons.js            # SVG icon library
│   ├── api.js              # Destination DB + Gemini AI
│   ├── renderer.js         # Trip result renderer
│   └── app.js              # Main app controller
├── .gitignore
└── README.md
```

## 🔑 How It Works

| Mode | Description |
|------|-------------|
| **Offline** (no key) | Uses 48 curated destinations with real data |
| **AI Mode** (with key) | Calls Gemini API for real-time data on ANY destination |

## 🛡️ Security

- ✅ `config.js` (with API key) is gitignored — never pushed to GitHub
- ✅ `config.example.js` is the public template — no secrets
- ✅ No backend server — fully client-side
- ✅ No analytics or tracking

## 💻 Tech Stack

- Pure **HTML5**, **CSS3**, **JavaScript** (ES6+)
- **Google Gemini 2.0 Flash** API (optional)
- Zero dependencies — works as a static site

## 📄 License

MIT License — free to use, modify, and distribute.

---

Made with ❤️ by TripGenius
