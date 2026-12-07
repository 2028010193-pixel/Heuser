import os
from pathlib import Path
from flask import Flask, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
app = Flask(__name__)


def serve_page(folder, filename="index.html"):
    """Serve an HTML page or static asset from a Homework_9 subfolder."""
    return send_from_directory(BASE_DIR / folder, filename)


@app.route("/")
def home():
    return serve_page("home")


@app.route("/home/<path:filename>")
def home_files(filename):
    return serve_page("home", filename)


@app.route("/game/")
def game():
    return serve_page("game")


@app.route("/game/<path:filename>")
def game_files(filename):
    return serve_page("game", filename)


@app.route("/portfolio/")
def portfolio():
    return serve_page("portfolio")


@app.route("/portfolio/<path:filename>")
def portfolio_files(filename):
    return serve_page("portfolio", filename)


@app.route("/api/")
def api_page():
    return serve_page("api")


@app.route("/api/<path:filename>")
def api_files(filename):
    return serve_page("api", filename)


@app.route("/embedded/")
def embedded():
    return serve_page("embedded")


@app.route("/embedded/<path:filename>")
def embedded_files(filename):
    return serve_page("embedded", filename)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
