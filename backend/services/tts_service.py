

import os
from elevenlabs.client import ElevenLabs


def generate_speech(text, voice_id, output_path):
    """
    Generate speech using ElevenLabs and save it as an MP3 file.
    """

    # Get API key from environment variables
    api_key = os.getenv("ELEVENLABS_API_KEY")

    if not api_key:
        raise RuntimeError("ElevenLabs API key not found.")

    # Create ElevenLabs client
    client = ElevenLabs(api_key=api_key)

    # Generate speech
    audio = client.text_to_speech.convert(
        text=text,
        voice_id=voice_id,
        model_id="eleven_multilingual_v2",
        output_format="mp3_44100_128"
    )

    # Save generated audio
    with open(output_path, "wb") as audio_file:
        for chunk in audio:
            audio_file.write(chunk)

    return output_path


def get_available_voices():
    """
    Fetch available voices from ElevenLabs.
    """

    # Get API key from environment variables
    api_key = os.getenv("ELEVENLABS_API_KEY")

    if not api_key:
        raise RuntimeError("ElevenLabs API key not found.")

    # Create ElevenLabs client
    client = ElevenLabs(api_key=api_key)

    # Fetch available voices
    response = client.voices.search()

    voices = []

    for voice in response.voices:
        voices.append({
            "voice_id": voice.voice_id,
            "name": voice.name
        })

    return voices
