# Krikbuzz Live - System Architecture

## 1. Project Overview

Krikbuzz Live is a full-stack cricket score tracking application developed using React.js for the frontend and FastAPI for the backend.

## 2. System Architecture

The application follows a client-server architecture.

```text
           USER
             |
             v
      REACT FRONTEND
       (Port 5173)
             |
             | HTTP Requests
             v
       FASTAPI BACKEND
        (Port 8000)
             |
             v
        API ENDPOINTS
             |
     -------------------
     |        |        |
   Match    Score   Leaderboard
     |        |        |
     -------------------
             |
             v
        JSON RESPONSE
             |
             v
       REACT FRONTEND
             |
             v
       DISPLAY RESULTS
```

## 3. Frontend Architecture

Technology: React.js

Responsibilities:
- Display cricket match information.
- Show live scoreboard using demo data.
- Display recent ball updates.
- Show match prediction.
- Display leaderboard.
- Show commentary and fan community demo sections.

## 4. Backend Architecture

Technology: Python FastAPI

Responsibilities:
- Handle HTTP GET requests.
- Provide match information.
- Return score details.
- Provide recent ball updates.
- Return prediction and commentary demo responses.
- Provide leaderboard and chat welcome message.

## 5. API Communication

The React frontend communicates with the FastAPI backend using HTTP fetch requests.

Data Format: JSON

Backend URL:
http://127.0.0.1:8000

Frontend URL:
http://localhost:5173

## 6. API Endpoints

- GET /
- GET /api/match
- GET /api/score
- GET /api/ball-by-ball
- GET /api/predictions
- GET /api/leaderboard
- GET /api/commentary
- GET /api/chat

## 7. Future Enhancements

- Real-time cricket score integration.
- User authentication and authorization.
- Functional fan chat.
- AI-powered match commentary.
- Interactive match predictions.
- Database integration.

## 8. Conclusion

Krikbuzz Live demonstrates full-stack web development using React.js and FastAPI. The application connects frontend components with backend REST API endpoints and displays cricket-related information.