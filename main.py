from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Krikbuzz Live")

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://krikbuzz-live-frontend-kick.onrender.com",
    ],
    allow_origin_regex=r"https://.*\.onrender\.com",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Match Details
match = {
    "team1": "India",
    "team2": "Australia",
    "runs": 156,
    "wickets": 4,
    "overs": 18.2,
    "status": "LIVE"
}


@app.get("/")
def home():
    return {"message": "Welcome to Krikbuzz Live!"}


@app.get("/api/match")
def get_match():
    return match


@app.get("/api/score")
def get_score():
    return {
        "runs": match["runs"],
        "wickets": match["wickets"],
        "overs": match["overs"]
    }


@app.get("/api/ball-by-ball")
def ball_by_ball():
    return {
        "recent_balls": ["1", "4", "0", "2", "1", "6"]
    }


@app.get("/api/predictions")
def predictions():
    return {
        "prediction": "India has a good chance of winning",
        "note": "Demo prediction, not a real match forecast"
    }


@app.get("/api/leaderboard")
def leaderboard():
    return {
        "players": [
            {"name": "Chandana", "points": 100},
            {"name": "Rahul", "points": 80},
            {"name": "Priya", "points": 60}
        ]
    }


@app.get("/api/commentary")
def commentary():
    return {
        "commentary": "India is playing an exciting innings!"
    }


@app.get("/api/chat")
def chat():
    return {
        "message": "Welcome to Krikbuzz fan chat!"
    }