import { useState } from 'react'
import axios from 'axios'
import { SiSparkar } from "react-icons/si";

// --- The "Cool Mythological Animation" Component ---
function LoadingAnimation() {
  return (
    <div className="loading-container">
      <div className="loading-orb" />
      <p className="loading-text">
        Consulting the ancient scrolls...
      </p>
    </div>
  )
}

// --- The Component to Show the Story ---
function StoryDisplay({ storyData }) {
  return (
    <div className="story-container">
      {/* 1. The Story */}
      <h2 className="story-title">Your Legend</h2>
      <p className="story-text">{storyData.story}</p>

      {/* 2. The Moral */}
      <h3 className="story-subtitle">The Moral</h3>
      <blockquote className="story-moral">{storyData.moral}</blockquote>

      {/* 3. The Image Prompts */}
      <h3 className="story-subtitle">Visions to Imagine</h3>
      <div className="prompts-list">
        {storyData.image_prompts.map((prompt, index) => (
          <div key={index} className="prompt-item">
            <p>{prompt}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- The Main App Component ---
export default function App() {
  const [prompt, setPrompt] = useState('')
  const [storyData, setStoryData] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!prompt) return

    setIsLoading(true)
    setStoryData(null)
    setError(null)

    try {
      const response = await axios.post('http://127.0.0.1:8000/generate-story', {
        theme: prompt,
      })
      setStoryData(response.data)
    } catch (err) {
      console.error(err)
      setError('A cosmic disturbance occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-container">
      
      {/* 1. Header */}
      <header className="header">
        <h1 className="header-title">Mythos AI</h1>
        <p className="header-subtitle">Weave your own legend.</p>
      </header>

      {/* 2. Prompt Entering Window */}
      <form onSubmit={handleSubmit} className="prompt-form">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="What legend shall we write? e.g., 'A story where Ganesha uses a computer'"
          className="prompt-textarea"
          rows="3"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="prompt-button"
        >
          <SiSparkar size={24} />
        </button>
      </form>

      {/* 3. Display Area (Animation or Story) */}
      <div className="display-area">
        {isLoading && <LoadingAnimation />}
        
        {error && (
          <p className="error-text">{error}</p>
        )}

        {storyData && <StoryDisplay storyData={storyData} />}
      </div>
    </div>
  )
}