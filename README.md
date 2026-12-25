# 🏏 Krikbuzz Live

## About the Project
Krikbuzz Live is a cricket score tracking web application developed using React and FastAPI.

It provides cricket match information, score details, recent ball updates, match predictions, leaderboard, commentary and fan community demo sections.

## Features
- Live Match Scoreboard (Demo Data)
- Cricket Score API
- Recent Ball Updates
- Match Prediction (Demo)
- Player Leaderboard
- AI Commentary (Demo)
- Fan Chat (Demo Interface)
- Ask the Match (Demo Interface)

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Python
- FastAPI
- Uvicorn

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Home |
| GET | /api/match | Match Details |
| GET | /api/score | Score Details |
| GET | /api/ball-by-ball | Recent Balls |
| GET | /api/predictions | Match Prediction |
| GET | /api/leaderboard | Leaderboard |
| GET | /api/commentary | Commentary |
| GET | /api/chat | Chat Welcome Message |

## How to Run

### Backend

Run from the project root:

```bash
python -m uvicorn main:app --reload
```

Backend URL:
http://127.0.0.1:8000

API Documentation:
http://127.0.0.1:8000/docs

### Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:
http://localhost:5173

## Project Status
Frontend and backend demo application with tested API endpoints.

Some features currently use static demonstration data and require further integration for real-time functionality.

## Developer
Chandana