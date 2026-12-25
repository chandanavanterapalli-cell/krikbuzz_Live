# Krikbuzz Live - Architecture

## 1. Overview
Krikbuzz Live is a full-stack cricket score tracking application.

## 2. Technologies
- Frontend: React.js, JavaScript, CSS, Vite
- Backend: Python, FastAPI, Uvicorn
- Communication: REST API
- Data Format: JSON

## 3. Architecture

User
  |
  v
React Frontend (Port 5173)
  |
  v
FastAPI Backend (Port 8000)
  |
  v
REST API Endpoints
  |
  v
JSON Responses
  |
  v
Frontend Display

## 4. API Endpoints
- GET /
- GET /api/match
- GET /api/score
- GET /api/ball-by-ball
- GET /api/predictions
- GET /api/leaderboard
- GET /api/commentary
- GET /api/chat

## 5. Future Enhancements
- Real-time cricket data
- User authentication
- Functional fan chat
- AI-powered commentary
- Database integration