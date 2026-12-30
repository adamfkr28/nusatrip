# 🧭 NusaTrip — Open Trip Platform with NARA AI

> An open-trip booking and travel assistant platform powered by **NARA AI**, combining LLM tool calling, face & voice perception, news scraping, and a full-stack React + FastAPI architecture.

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Tailwind-61DAFB?logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688?logo=fastapi&logoColor=white)
![Database](https://img.shields.io/badge/Database-SQLite%20%7C%20PostgreSQL-336791?logo=postgresql&logoColor=white)
![AI](https://img.shields.io/badge/AI-LLM%20Tools%20%7C%20InsightFace%20%7C%20faster--whisper-FF6F00)

---

## ✨ Highlights & Extra Features

- **NARA AI Assistant:** Supports LLM tool calling with a deterministic rule-based fallback mode (works without an API key).
- **Multimodal Perception:** Face recognition via **InsightFace** and speech-to-text via **faster-whisper**.
- **News Aggregation:** Travel/destination news scraping powered by **BeautifulSoup**.
- **Beyond the Core Spec:**
  - Remaining seat availability per departure date
  - Day-by-day itineraries
  - Side-by-side comparison for up to 3 packages
  - Saved favorites
  - Text-to-speech readouts
  - Admin dashboard (`/#admin`) with CSV export

## GitHub Pages demo

The UI demo is published at **https://adamfkr28.github.io/nusatrip/**. GitHub Pages only hosts static files, so login, trip browsing, and booking confirmation are simulated in the browser; bookings are not saved and server-backed AI/admin features are unavailable. To use the complete backend, deploy the Docker service with `render.yaml`.

---

## 🚀 Quick Start

### Windows

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
