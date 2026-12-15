# Text-to-Speech Application

## 1. Project Overview

The Text-to-Speech Application is a web-based application that converts written text into natural-sounding speech using the ElevenLabs Text-to-Speech API.

Users can enter text, select a language and voice, generate speech, listen to the generated audio, and download the audio file.

## 2. Features

- Convert text into speech.
- Support for multiple languages.
- Select from available AI voices.
- Generate natural-sounding speech using ElevenLabs.
- Play generated audio directly in the browser.
- Download generated MP3 audio files.
- Text input limit of 500 characters.
- Backend health check and input validation.

## 3. Technologies Used

### Frontend
- React 19
- Vite
- JavaScript
- CSS

### Backend
- Python
- Flask
- Flask-CORS
- ElevenLabs API
- Gunicorn

### Deployment
- Vercel (Frontend)
- Render (Backend)

## 4. Supported Languages

The application supports the following languages:

| Language | Code |
|---|---|
| English | en |
| Hindi | hi |
| Gujarati | gu |
| Marathi | mr |
| Spanish | es |
| French | fr |
| German | de |

Available voices are fetched from the ElevenLabs API.

## 5. Project Structure

```text
Text-to-Speech-Project/
│
├── backend/
│   ├── routes/
│   │   └── tts_routes.py
│   ├── services/
│   │   └── tts_service.py
│   ├── generated_audio/
│   └── app.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── .env
├── .gitignore
├── requirements.txt
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Python
- Node.js and npm
- Git
- ElevenLabs API key

### Backend Setup

1. Clone the repository.

```bash
git clone https://github.com/shauryamarathe290306-wq/text-to-speech-project.git
```

2. Navigate to the project directory.

```bash
cd text-to-speech-project
```

3. Create and activate a virtual environment.

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

4. Install Python dependencies.

```bash
pip install -r requirements.txt
```

5. Create a `.env` file in the project root and add your ElevenLabs API key.

```env
ELEVENLABS_API_KEY=your_api_key_here
```

6. Start the Flask backend.

```bash
python -m flask --app backend.app run --port 5000
```

The backend runs locally at:

`http://127.0.0.1:5000`

### Frontend Setup

1. Open another terminal.
2. Navigate to the frontend directory.

```bash
cd frontend
```

3. Install dependencies.

```bash
npm install
```

4. Create a frontend `.env` file with the local backend URL.

```env
VITE_API_BASE_URL=http://127.0.0.1:5000/api
```

5. Start the frontend.

```bash
npm run dev
```

The frontend runs locally at the URL displayed by Vite, usually:

`http://localhost:5173`

## 7. API Documentation

The backend provides the following API endpoints.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Checks backend status |
| GET | `/api/voices` | Fetches available voices |
| POST | `/api/tts` | Generates speech |
| GET | `/api/audio/<filename>` | Serves generated MP3 audio |

### Generate Speech

**Endpoint:** `/api/tts`

**Method:** POST

**Request Body:**

```json
{
  "text": "Hello, welcome to my application.",
  "language": "en",
  "voice": "VOICE_ID"
}
```

**Successful Response:**

```json
{
  "success": true,
  "message": "Speech generated successfully",
  "audio_url": "/api/audio/generated-file.mp3",
  "received_language": "en",
  "received_text": "Hello, welcome to my application.",
  "received_voice": "VOICE_ID"
}
```

The application returns an error if the text is empty, exceeds 500 characters, the language is unsupported, or the request is invalid.

## 8. Deployment

The application is deployed using the following platforms:

**Frontend (Vercel):**

https://text-to-speech-project-one.vercel.app/

**Backend (Render):**

https://text-to-speech-project-drur.onrender.com

**Backend Health Check:**

https://text-to-speech-project-drur.onrender.com/api/health

## 9. Environment Variables

The application uses the following environment variables:

| Variable | Purpose |
|---|---|
| `ELEVENLABS_API_KEY` | Authenticates requests to ElevenLabs |
| `VITE_API_BASE_URL` | Defines the backend API URL for the frontend |

**Important:** Never upload API keys or `.env` files containing secrets to GitHub.

## 10. Future Enhancements

- Add more language options.
- Add additional voice customization.
- Improve the user interface.
- Add user authentication.
- Maintain a history of generated audio files.

## 11 Project Demonstration Video

Watch the Text-to-Speech Application demonstration:

[Click here to watch the project demo] : https://drive.google.com/file/d/1fSL_JQQmWHhL1B757cdwphujHaSs4VvN/view?usp=sharing

## 12. Author

**Shaurya Marathe**

Text-to-Speech Application Project