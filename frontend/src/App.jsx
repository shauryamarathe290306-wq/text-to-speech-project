
import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  return (
    <main className="app-container">

      {/* Header */}
      <header className="hero-section">
        <div className="microphone-icon">🎙️</div>

        <h1>Text to Speech</h1>

        <p>Convert your text into natural-sounding speech</p>
      </header>

      {/* Text Input Section */}
      <section className="input-card">

        <h2>✏️ Enter Your Text</h2>

        <textarea
  placeholder="Type or paste your text here..."
  value={text}
  onChange={(e) => setText(e.target.value)}
/>

        <div className="text-info">
          <span>▣ 0 / 500 characters</span>
          <span>│</span>
          <span>▤ 0 words</span>

          <button type="button">🗑 Clear Text</button>
        </div>

        {/* Selection Section */}
        <div className="selection-container">

          <div className="selection-group">
            <h2>🌐 Select Language</h2>

            <select defaultValue="English">
              <option>English</option>
            </select>
          </div>

          <div className="selection-group">
            <h2>🔊 Select Voice</h2>

            <select defaultValue="Rachel (Female)">
              <option>Rachel (Female)</option>
            </select>
          </div>

        </div>

        <button className="generate-button" type="button">
          ▶ Generate Speech
        </button>

      </section>

      {/* Generated Audio Section */}
      <section className="audio-card">

        <h2>🔊 Generated Audio</h2>

        <audio controls />

        <button className="download-button" type="button">
          ↓ Download Audio
        </button>

        <div className="message-box">
          ℹ️ Please enter text to generate speech.
        </div>

      </section>

    </main>
  )
}

export default App
