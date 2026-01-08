from flask import Flask, request, jsonify, redirect, send_from_directory
from db import insert_url, get_original
import random, string, os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.abspath(os.path.join(BASE_DIR, "..", "frontend"))

app = Flask(__name__)


# ---------- FRONTEND ----------
@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")

@app.route("/script.js")
def script():
    return send_from_directory(FRONTEND_DIR, "script.js")

@app.route("/style.css")
def style():
    return send_from_directory(FRONTEND_DIR, "style.css")

@app.route("/")
def index():
    return send_from_directory(FRONTEND_DIR, "index.html")



# ---------- HELPERS ----------
def generate_pipiurl(length=6):
    chars = string.ascii_letters + string.digits
    return ''.join(random.choice(chars) for _ in range(length))

def is_valid_url(url):
    return url and url.startswith(("http://", "https://"))


# ---------- API ----------
@app.route("/api/shorten", methods=["POST"])
def shorten():
    data = request.get_json()
    if not data or "original" not in data:
        return jsonify({"error": "original is required"}), 400

    original = data["original"]
    if not is_valid_url(original):
        return jsonify({"error": "Invalid URL"}), 400

    pipiurl = generate_pipiurl()
    while get_original(pipiurl):
        pipiurl = generate_pipiurl()

    insert_url(original, pipiurl)
    return jsonify({"short_url": f"/{pipiurl}"})


@app.route("/<pipiurl>")
def redirect_short(pipiurl):
    original = get_original(pipiurl)
    if original:
        return redirect(original)
    return "URL not found", 404


if __name__ == "__main__":
    app.run(debug=True)
