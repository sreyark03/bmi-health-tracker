# BMI Health Tracker 💪

A full-stack web application that helps users calculate their Body Mass Index (BMI), receive personalized health insights, and track their wellness journey over time. It combines an interactive frontend with a robust backend to deliver real-time BMI calculations, category-based dietary recommendations, and historical progress tracking.

## Objective

Beyond just calculating a number, this app focuses on user engagement and emotional support — delivering encouraging feedback based on BMI category, along with actionable diet plans and progress visualization.

## Features

- ⚡ Real-time BMI calculation
- 🍎 Category-based dietary recommendations
- 📊 Historical BMI progress tracking
- 🎨 Custom-designed responsive UI with glassmorphism effects and animations
- 🧭 Multi-page navigation (Welcome, BMI Calculator, Diet Plan, History)

## Tech Stack

**Frontend**
- React.js — Component-based UI architecture
- React Router DOM — Client-side routing
- Axios — HTTP client for API communication
- CSS3 — Custom responsive styling (no external UI libraries)

**Backend**
- Node.js / Express.js — RESTful API server
- MySQL — Persistent storage of BMI records (height, weight, BMI value, category, timestamp)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|--------------|
| POST | `/api/bmi/calculate` | Stores a new BMI calculation |
| GET | `/api/bmi/history` | Retrieves historical BMI records |

## Project Structure
BMI_Calculator/
├── frontend-react/ # React (Vite) frontend
└── backend/ # Node.js/Express backend + MySQL
## Getting Started

### Backend Setup
```bash
cd backend
npm install
node server.js
```
Server runs on `http://localhost:5001`

### Frontend Setup
```bash
cd frontend-react
npm install
npm run dev
```
Frontend runs on `http://localhost:5173`

> **Note:** You'll need MySQL installed and running locally, with your database credentials configured in the backend (e.g., in a `.env` file).

## Screenshots

*(Add a screenshot or two here)*

## Author

Sreya R Kuttiyeri,
MCA Student

---
