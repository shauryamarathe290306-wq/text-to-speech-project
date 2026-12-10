
import os
import uuid

from flask import Blueprint, jsonify, request, send_from_directory

from backend.services.tts_service import get_available_voices, generate_speech

tts_bp = Blueprint("tts", __name__)

# Folder for storing generated MP3 files
BACKEND_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
AUDIO_DIR = os.path.join(BACKEND_DIR, "generated_audio")

os.makedirs(AUDIO_DIR, exist_ok=True)


@tts_bp.route("/voices", methods=["GET"])
def fetch_voices():
    try:
        voices = get_available_voices()

        return jsonify({
            "success": True,
            "voices": voices
        }), 200

    except Exception as error:
        print("Error fetching voices:", error)

        return jsonify({
            "success": False,
            "error": "Unable to fetch available voices"
        }), 502


@tts_bp.route("/tts", methods=["POST"])
def generate_speech_route():

    # Validate Content-Type
    if not request.is_json:
        return jsonify({
            "success": False,
            "error": "Content-Type must be application/json"
        }), 400

    # Validate JSON body
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Request body must be a valid JSON object"
        }), 400

    text = data.get("text")
    language = data.get("language")
    voice = data.get("voice")

    # Validate text
    if not isinstance(text, str) or not text.strip():
        return jsonify({
            "success": False,
            "error": "Text cannot be empty"
        }), 400

    if len(text) > 500:
        return jsonify({
            "success": False,
            "error": "Text cannot exceed 500 characters"
        }), 400

    # Validate language
    supported_languages = ["en", "hi", "gu", "mr", "es", "fr", "de"]

    if language not in supported_languages:
        return jsonify({
            "success": False,
            "error": "Unsupported language"
        }), 400

    # Validate voice
    if not isinstance(voice, str) or not voice.strip():
        return jsonify({
            "success": False,
            "error": "Please select a valid voice"
        }), 400

    try:
        # Generate a unique MP3 filename
        filename = f"{uuid.uuid4().hex}.mp3"
        output_path = os.path.join(AUDIO_DIR, filename)

        # Generate actual speech using ElevenLabs
        generate_speech(
            text=text.strip(),
            voice_id=voice,
            output_path=output_path
        )

        return jsonify({
            "success": True,
            "message": "Speech generated successfully",
            "audio_url": f"/api/audio/{filename}",
            "received_language": language,
            "received_text": text,
            "received_voice": voice
        }), 200

    except Exception as error:
        print("Error generating speech:", error)

        return jsonify({
            "success": False,
            "error": "Speech generation failed. Please try again."
        }), 502


# Serve generated MP3 files
@tts_bp.route("/audio/<filename>", methods=["GET"])
def serve_audio(filename):
    return send_from_directory(
        AUDIO_DIR,
        filename,
        mimetype="audio/mpeg"
    )
