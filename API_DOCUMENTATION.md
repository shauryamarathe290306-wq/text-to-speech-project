# API Documentation
## Text-to-Speech Application

### 1. Project Overview

The Text-to-Speech Application provides speech generation functionality using the ElevenLabs Text-to-Speech API.

The backend is developed using Python Flask and provides REST API endpoints to check server health, retrieve available voices, generate speech, and retrieve generated audio files.

### 2. Base URLs

**Local Development**

```text
http://127.0.0.1:5000/api
```

**Production (Render)**

```text
https://text-to-speech-project-drur.onrender.com/api
```

---

### 3. API Endpoints

#### Endpoint 1: Check Backend Health

- **Method:** GET
- **Endpoint:** `/health`
- **Purpose:** Checks whether the backend server is running.

**Example Request**

```text
GET /api/health
```

**Success Response (200 OK)**

```json
{
  "status": "ok"
}
```

#### Endpoint 2: Get Available Voices

- **Method:** GET
- **Endpoint:** `/voices`
- **Purpose:** Retrieves available voices from ElevenLabs.

**Example Request**

```text
GET /api/voices
```

**Success Response (200 OK)**

```json
{
  "success": true,
  "voices": [
    {
      "name": "Bella - Professional, Bright, Warm",
      "voice_id": "hpp4J3VqNfWAUOO0d1Us"
    },
    {
      "name": "Roger - Laid-Back, Casual, Resonant",
      "voice_id": "CwhRBWXzGAHq8TQ4Fs17"
    }
  ]
}
```

The actual response contains the available voices returned by ElevenLabs.

**Error Response (502 Bad Gateway)**

```json
{
  "success": false,
  "error": "Unable to fetch available voices"
}
```

#### Endpoint 3: Generate Speech

- **Method:** POST
- **Endpoint:** `/tts`
- **Purpose:** Converts the submitted text into speech using ElevenLabs.

**Request Headers**

```text
Content-Type: application/json
```

**Request Body**

```json
{
  "text": "Hello, welcome to my application.",
  "language": "en",
  "voice": "hpp4J3VqNfWAUOO0d1Us"
}
```

**Supported Languages**

| Language | Language Code |
|---|---|
| English | en |
| Hindi | hi |
| Gujarati | gu |
| Marathi | mr |
| Spanish | es |
| French | fr |
| German | de |

**Success Response (200 OK)**

```json
{
  "success": true,
  "message": "Speech generated successfully",
  "audio_url": "/api/audio/generated-file.mp3",
  "received_language": "en",
  "received_text": "Hello, welcome to my application.",
  "received_voice": "hpp4J3VqNfWAUOO0d1Us"
}
```

The actual audio filename is generated uniquely for every speech generation request.

**Error Responses**

| Status Code | Error Message |
|---|---|
| 400 | Content-Type must be application/json |
| 400 | Request body must be a valid JSON object |
| 400 | Text cannot be empty |
| 400 | Text cannot exceed 500 characters |
| 400 | Unsupported language |
| 400 | Please select a valid voice |
| 502 | Speech generation failed. Please try again. |

#### Endpoint 4: Retrieve Generated Audio

- **Method:** GET
- **Endpoint:** `/audio/{filename}`
- **Purpose:** Retrieves the generated MP3 audio file.

**Example Request**

```text
GET /api/audio/generated-file.mp3
```

**Example Local URL**

```text
http://127.0.0.1:5000/api/audio/generated-file.mp3
```

**Response**

Returns the generated MP3 audio file.

**Content-Type:**

```text
audio/mpeg
```

The frontend uses this endpoint to play and download the generated audio.

---

### 4. Input Validation

The backend performs the following validations:

- Text input must not be empty.
- Maximum text length is 500 characters.
- Only supported language codes are accepted.
- A non-empty voice ID must be provided.
- Speech generation requests must use JSON format.
- The request body must be a valid JSON object.

### 5. Technology Used

- Python
- Flask
- ElevenLabs Text-to-Speech API
- REST API
- JSON
- MP3 Audio Format

### 6. Speech Generation Configuration

The application uses the following ElevenLabs configuration:

- **Model:** `eleven_multilingual_v2`
- **Output Format:** `mp3_44100_128`
- **Voice:** Selected using the voice ID.
- **Audio Storage:** Generated audio files are saved in the backend's `generated_audio` directory.

**Note:** The backend validates the selected language code, but the current implementation does not explicitly pass that language code to the ElevenLabs speech generation method.

### 7. Deployment Information

**Backend Hosting Platform:** Render

**Production Backend URL:**

```text
https://text-to-speech-project-drur.onrender.com
```

**Health Check URL:**

```text
https://text-to-speech-project-drur.onrender.com/api/health
```

### 8. Security

- The ElevenLabs API key is stored in an environment variable.
- The API key is not included in the frontend source code.
- Environment files containing secrets are excluded using `.gitignore`.

### 9. Conclusion

The REST API connects the React frontend with the Python Flask backend and the ElevenLabs Text-to-Speech service. It supports voice retrieval, speech generation, audio playback, and audio file retrieval.