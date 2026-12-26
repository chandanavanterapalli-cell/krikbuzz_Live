import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'https://krikbuzz-live-gb6h.onrender.com'

function App() {
  const [match, setMatch] = useState(null)
  const [balls, setBalls] = useState([])
  const [prediction, setPrediction] = useState('')
  const [players, setPlayers] = useState([])
  const [commentary, setCommentary] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [m, b, p, l, c] = await Promise.all([
          fetch(`${API_URL}/api/match`).then(r => r.json()),
          fetch(`${API_URL}/api/ball-by-ball`).then(r => r.json()),
          fetch(`${API_URL}/api/predictions`).then(r => r.json()),
          fetch(`${API_URL}/api/leaderboard`).then(r => r.json()),
          fetch(`${API_URL}/api/commentary`).then(r => r.json())
        ])

        setMatch(m)
        setBalls(b.recent_balls)
        setPrediction(p.prediction)
        setPlayers(l.players)
        setCommentary(c.commentary)
      } catch (error) {
        console.log('Backend connection error:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  return (
    <div className="app">

      <header className="navbar">
        <h1>🏏 KRIKBUZZ LIVE</h1>
        <nav>
          <a href="#home">Home</a>
          <a href="#scores">Live Scores</a>
          <a href="#features">Features</a>
          <a href="#leaderboard">Leaderboard</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <h1>CRICKET NEVER STOPS</h1>
        <p>Follow every ball. Experience every moment.</p>
        <a href="#scores" className="hero-btn">Explore Live Scores</a>
      </section>

      <main>

        <section className="matches" id="scores">
          <h2>🔥 LIVE MATCHES</h2>

          {loading ? (
            <p>Loading match details...</p>
          ) : match ? (
            <div className="match-card live-card">
              <p className="live">● {match.status}</p>
              <h3>{match.team1} vs {match.team2}</h3>
              <h1>{match.runs}/{match.wickets}</h1>
              <p>Overs: {match.overs}</p>
              <p>Match Status: {match.status}</p>
            </div>
          ) : (
            <p>Unable to load match. Check backend connection.</p>
          )}
        </section>

        <section className="features" id="features">

          <div className="match-card">
            <h2>🏏 Recent Balls</h2>
            <div className="balls">
              {balls.map((ball, index) => (
                <span key={index}>{ball}</span>
              ))}
            </div>
          </div>

          <div className="match-card">
            <h2>🔮 Match Prediction</h2>
            <p>{prediction || 'Prediction unavailable'}</p>
            <small>Demo prediction – not a real match forecast.</small>
          </div>

          <div className="match-card" id="leaderboard">
            <h2>🏆 Leaderboard</h2>
            {players.map((player, index) => (
              <p key={index}>
                {index + 1}. {player.name} – {player.points} points
              </p>
            ))}
          </div>

          <div className="match-card">
            <h2>🎤 AI Commentary</h2>
            <p>{commentary || 'Commentary unavailable'}</p>
            <small>Demo commentary</small>
          </div>

          <div className="match-card">
            <h2>💬 Fan Chat</h2>
            <p>Welcome to Krikbuzz fan community!</p>
            <p>Fan chat interface – demo section.</p>
          </div>

          <div className="match-card">
            <h2>🤖 Ask the Match</h2>
            <p>Match information and score details are available above.</p>
            <small>Demo section – AI question answering is not connected.</small>
          </div>

        </section>

      </main>

      <footer>
        <h2>🏏 KRIKBUZZ LIVE</h2>
        <p>Cricket Never Stops!</p>
        <p>© 2026 Krikbuzz Live. All rights reserved.</p>
      </footer>

    </div>
  )
}

export default App