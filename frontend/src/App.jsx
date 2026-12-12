
import { useState, useEffect } from 'react'
import { getHealth, getVoices, generateSpeech } from './services/api'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [message, setMessage] = useState('')
  const [language, setLanguage] = useState('en')
  const [voice, setVoice] = useState('')
  const [voices, setVoices] = useState([])
  const [voicesLoading, setVoicesLoading] = useState(true)
  const [backendStatus, setBackendStatus] = useState('Checking backend...')
  const [generating, setGenerating] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')

  // Check backend connection
  useEffect(() => {
    const checkBackend = async () => {
      try {
        const data = await getHealth()

        if (data.status === 'ok') {
          setBackendStatus('Connected to backend')
        } else {
          setBackendStatus('Unexpected backend response')
        }
      } catch (error) {
        setBackendStatus('Backend connection failed')
      }
    }

    checkBackend()
  }, [])

  // Fetch available ElevenLabs voices
  useEffect(() => {
    const fetchVoices = async () => {
      try {
        const data = await getVoices()

        if (data.success && data.voices.length > 0) {
          setVoices(data.voices)
          setVoice(data.voices[0].voice_id)
        } else {
          setMessage('No voices are currently available.')
        }
      } catch (error) {
        setMessage('Unable to load available voices.')
      } finally {
        setVoicesLoading(false)
      }
    }

    fetchVoices()
  }, [])

  // Generate speech button
  const handleGenerate = async () => {
    if (text.trim() === '') {
      setMessage('Please enter some text to generate speech.')
      return
    }

    if (!voice) {
      setMessage('Please select a voice.')
      return
    }

    try {
      setGenerating(true)
      setMessage('Sending request to backend...')

      const data = await generateSpeech(text, language, voice)

      console.log('Backend Response:', data)
if (data.success) {
setAudioUrl(`${(import.meta.env.VITE_API_BASE_URL || '').replace(/\/api$/, '')}${data.audio_url}`)
  setMessage('Speech generated successfully!')
} else {
  setMessage('Backend could not process your request.')
}
    } catch (error) {
      console.error('Backend Error:', error)
      setMessage('Unable to connect to backend.')
    } finally {
      setGenerating(false)
    }
  }

  return (
    <main className="app-container">

      {/* Header */}
      <header className="hero-section">
        <div className="microphone-icon">🎙️</div>

        <h1>Text to Speech</h1>

        <p>Convert your text into natural-sounding speech</p>
      </header>

      {/* Backend Status */}
      <p className="backend-status">
        {backendStatus}
      </p>

      {/* Text Input Section */}
      <section className="input-card">

        <h2>✏️ Enter Your Text</h2>

        <textarea
          placeholder="Type or paste your text here..."
          value={text}
          onChange={(e) => {
            if (e.target.value.length <= 500) {
              setText(e.target.value)
              setMessage('')
            }
          }}
          maxLength={500}
        />

        {/* Character and Word Count */}
        <div className="text-info">
          <span>▣ {text.length} / 500 characters</span>
          <span>│</span>
          <span>
            ▤ {text.trim() === '' ? 0 : text.trim().split(/\s+/).length} words
          </span>

          <button
            type="button"
            onClick={() => {
              setText('')
              setMessage('')
            }}
          >
            🗑 Clear Text
          </button>
        </div>

        {/* Language and Voice Selection */}
        <div className="selection-container">

          <div className="selection-group">
            <h2>🌐 Select Language</h2>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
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
              disabled={voicesLoading || voices.length === 0}
            >
              {voicesLoading ? (
                <option value="">Loading voices...</option>
              ) : (
                voices.map((item) => (
                  <option key={item.voice_id} value={item.voice_id}>
                    {item.name}
                  </option>
                ))
              )}
            </select>
          </div>

        </div>

        {/* Generate Speech Button */}
        <button
          className="generate-button"
          type="button"
          onClick={handleGenerate}
          disabled={generating || voicesLoading}
        >
          {generating ? '⏳ Sending Request...' : '▶ Generate Speech'}
        </button>

        {/* Error and Success Message */}
        {message && (
          <div className="message-box">
            {message}
          </div>
        )}

      </section>

      {/* Generated Audio Section */}
      <section className="audio-card">

        <h2>🔊 Generated Audio</h2>

        <audio controls src={audioUrl}>
  Your browser does not support the audio element.
</audio>

        <a
  className="download-button"
  href={audioUrl}
  download="generated-speech.mp3"
  style={{
    pointerEvents: audioUrl ? 'auto' : 'none',
    opacity: audioUrl ? 1 : 0.5,
  }}
>
  ↓ Download Audio
</a>
      </section>

    </main>
  )
}

export default App
