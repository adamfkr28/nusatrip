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

## Deploy to Render (demo)

Use **New → Blueprint** in Render and connect this repository; Render reads `render.yaml` to build the Docker service. The free setup uses temporary storage, so SQLite bookings may be lost when the service restarts. Do not use it for real bookings without persistent storage or a managed database.

The UI is also published through GitHub Pages: **https://adamfkr28.github.io/nusatrip/**

---

## 🚀 Quick Start

### Windows

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
