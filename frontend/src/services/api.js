
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api'

// Check backend health
export const getHealth = async () => {
  const response = await fetch(`${API_BASE_URL}/health`)

  if (!response.ok) {
    throw new Error('Backend health check failed')
  }

  return response.json()
}

// Fetch available voices
export const getVoices = async () => {
  const response = await fetch(`${API_BASE_URL}/voices`)

  if (!response.ok) {
    throw new Error('Failed to fetch available voices')
  }

  return response.json()
}

// Generate speech
export const generateSpeech = async (text, language, voice) => {
  const response = await fetch(`${API_BASE_URL}/tts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      text,
      language,
      voice,
    }),
  })

  if (!response.ok) {
    throw new Error('Speech generation failed')
  }

  return response.json()
}
