
import os
from dotenv import load_dotenv
from flask import Flask, jsonify
from flask_cors import CORS
from backend.routes.tts_routes import tts_bp

# Load environment variables from the root .env file
load_dotenv()

app = Flask(__name__)
CORS(app)

# Register TTS routes
app.register_blueprint(tts_bp, url_prefix="/api")


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok"
    }), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
