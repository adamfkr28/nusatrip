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

Untuk menjalankan seluruh aplikasi dengan FastAPI dan UI di satu URL menggunakan free sandbox:

1. Buat akun di [Northflank](https://northflank.com/) dan pilih **Free Sandbox** (hindari layanan/add-on berbayar).
2. Buat project/service dari repository GitHub `adamfkr28/nusatrip`, pilih build method **Dockerfile** di root.
3. Atur port aplikasi ke `7860` dan health-check path ke `/api/config`.
4. Deploy. Aktifkan auto-deploy dari branch `main` agar push GitHub berikutnya memperbarui aplikasi.

Northflank akan memberikan URL publik setelah service berhasil aktif. NARA memakai fallback tanpa API key; atur `GROQ_API_KEY` dan `LLM_MODEL` sebagai environment variables bila ingin memakai LLM hosted. SQLite menyimpan booking pada container aktif, tetapi datanya bisa hilang saat container dibangun ulang; gunakan database eksternal jika perlu booking persisten.

Backend lokal: `python run.py` (http://localhost:8000). Container production memakai port 7860.

---

## 🚀 Quick Start

### Windows

```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
