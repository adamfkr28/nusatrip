---
title: NusaTrip
emoji: 🌏
colorFrom: green
colorTo: yellow
sdk: docker
app_port: 7860
---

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

## Gratis: demo GitHub Pages + backend penuh

GitHub Pages demo: **https://adamfkr28.github.io/nusatrip/**. GitHub Pages hanya hosting file statis; demo ini tidak menyimpan booking.

Untuk menjalankan seluruh aplikasi gratis dengan FastAPI, database SQLite, dan UI di satu URL:

1. Buat **Public Docker Space** bernama `nusatrip` di [huggingface.co/new-space](https://huggingface.co/new-space).
2. Di repository GitHub ini, tambahkan repository variable `HF_SPACE` dengan nilai `username/nusatrip` (username akun Hugging Face kamu).
3. Buat Hugging Face access token dengan izin **write**, lalu simpan sebagai GitHub Actions secret bernama `HF_TOKEN` di **Settings → Secrets and variables → Actions**. Jangan kirim token lewat chat.
4. Jalankan workflow **Deploy full app to Hugging Face Space** dari tab Actions. Push selanjutnya ke `main` akan deploy otomatis.

URL Space akan berbentuk `https://username-nusatrip.hf.space`. NARA memakai fallback tanpa API key; tambahkan `GROQ_API_KEY` dan `LLM_MODEL` sebagai Space secrets bila ingin memakai LLM hosted. Free Space bisa sleep saat idle dan SQLite lokal dapat hilang saat container dibangun ulang; gunakan database eksternal jika perlu booking yang persisten.

Backend lokal: `python run.py` (http://localhost:8000). Container Hugging Face memakai port 7860.

---

## 🚀 Quick Start

### Windows

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
