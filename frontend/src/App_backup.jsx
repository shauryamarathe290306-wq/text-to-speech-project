
import { useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const [language, setLanguage] = useState('en')
  const [voice, setVoice] = useState('Rachel')

const handleGenerate = () => {
  if (text.trim() === '') {
    setMessage('Please enter some text to generate speech.')
    return
  }

  setMessage('')
}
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
  onChange={(e) => {
  if (e.target.value.length <= 500) {
    setText(e.target.value)
  }
}}
maxLength={500}
/>

        <div className="text-info">
          <span>▣ {text.length} / 500 characters</span>
          <span>│</span>
          <span>
  ▤ {text.trim() === '' ? 0 : text.trim().split(/\s+/).length} words
</span>

          <button type="button" onClick={() => setText('')}>
  🗑 Clear Text
</button>
        </div>

        {/* Selection Section */}
        <div className="selection-container">

          <div className="selection-group">
            <h2>🌐 Select Language</h2>

            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
  <option value="en">English</option>
  <option value="hi">Hindi</option>
  <option value="gu">Gujarati</option>
  <option value="mr">Marathi</option>
  <option value="es">Spanish</option>
  <option value="fr">French</option>
  <option value="de">German</option>
</select>
          </div>

          <div className="selection-group">
            <h2>🔊 Select Voice</h2>

            <select
  value={voice}
  onChange={(e) => setVoice(e.target.value)}
>
  <option value="Rachel">Rachel (Female)</option>
</select>
          </div>

        </div>

        <button
  className="generate-button"
  type="button"
  onClick={handleGenerate}
>
  ▶ Generate Speech
</button>

        {message && (
  <div className="message-box">
    ⚠️ {message}
  </div>
)}

      </section>

      {/* Generated Audio Section */}
      <section className="audio-card">

        <h2>🔊 Generated Audio</h2>

        <audio controls />

        <button className="download-button" type="button">
          ↓ Download Audio
        </button>

      </section>

    </main>
  )
}

export default App
