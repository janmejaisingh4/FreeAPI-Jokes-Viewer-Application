import { useState, useEffect } from 'react'
import './App.css'

interface Joke {
  id: string
  content: string
  type: string
}

interface JokeResponse {
  statusCode: number
  data: {
    randomJokes: Joke[]
  }
}

function App() {
  const [joke, setJoke] = useState<Joke | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [favorites, setFavorites] = useState<Joke[]>([])
  const [showFavorites, setShowFavorites] = useState(false)

  const API_URL = 'https://api.freeapi.app/api/v1/public/randomjokes'

  const fetchJoke = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(API_URL)
      const data: JokeResponse = await response.json()
      if (data.statusCode === 200 && data.data.randomJokes.length > 0) {
        setJoke(data.data.randomJokes[0])
      } else {
        setError('Failed to fetch joke')
      }
    } catch (err) {
      setError('Unable to fetch joke. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchJoke()
  }, [])

  const toggleFavorite = (currentJoke: Joke) => {
    const isFavorited = favorites.some((fav) => fav.id === currentJoke.id)
    if (isFavorited) {
      setFavorites(favorites.filter((fav) => fav.id !== currentJoke.id))
    } else {
      setFavorites([...favorites, currentJoke])
    }
  }

  const isFavorited = joke ? favorites.some((fav) => fav.id === joke.id) : false

  return (
    <div className="app">
      <header className="header">
        <h1>😂 Joke Viewer</h1>
        <p>Brighten your day with random jokes!</p>
      </header>

      <div className="tabs">
        <button
          className={`tab-btn ${!showFavorites ? 'active' : ''}`}
          onClick={() => setShowFavorites(false)}
        >
          Random Joke
        </button>
        <button
          className={`tab-btn ${showFavorites ? 'active' : ''}`}
          onClick={() => setShowFavorites(true)}
        >
          Favorites {favorites.length > 0 && `(${favorites.length})`}
        </button>
      </div>

      <main className="container">
        {!showFavorites ? (
          <>
            {error && <div className="error">{error}</div>}

            {loading ? (
              <div className="loading">
                <div className="spinner"></div>
                <p>Loading joke...</p>
              </div>
            ) : joke ? (
              <div className="joke-card">
                <div className="joke-content">{joke.content}</div>
                <div className="joke-type">Type: {joke.type}</div>
                <div className="joke-actions">
                  <button
                    className={`btn favorite-btn ${isFavorited ? 'favorited' : ''}`}
                    onClick={() => toggleFavorite(joke)}
                    title={isFavorited ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    {isFavorited ? '❤️' : '🤍'} {isFavorited ? 'Favorited' : 'Add to Favorites'}
                  </button>
                  <button className="btn primary-btn" onClick={fetchJoke}>
                    Get Another Joke 🎉
                  </button>
                </div>
              </div>
            ) : null}
          </>
        ) : (
          <div className="favorites-section">
            {favorites.length > 0 ? (
              <>
                <h2>Your Favorite Jokes</h2>
                <div className="favorites-list">
                  {favorites.map((fav) => (
                    <div key={fav.id} className="favorite-item">
                      <p>{fav.content}</p>
                      <div className="favorite-actions">
                        <span className="joke-type-small">Type: {fav.type}</span>
                        <button
                          className="btn remove-btn"
                          onClick={() => toggleFavorite(fav)}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="empty-favorites">
                <p>No favorite jokes yet!</p>
                <p>Start adding jokes to your favorites 🌟</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default App
