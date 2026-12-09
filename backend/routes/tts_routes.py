
from flask import Blueprint, jsonify, request

tts_bp = Blueprint("tts", __name__)


@tts_bp.route("/tts", methods=["POST"])
def generate_speech():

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

    return jsonify({
        "success": True,
        "received_text": text,
        "received_language": language,
        "received_voice": voice
    }), 200
