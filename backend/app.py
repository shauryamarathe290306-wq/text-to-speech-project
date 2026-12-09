
from flask import Flask, jsonify
from routes.tts_routes import tts_bp

app = Flask(__name__)

# Register TTS routes
app.register_blueprint(tts_bp, url_prefix="/api")


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok"
    }), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
