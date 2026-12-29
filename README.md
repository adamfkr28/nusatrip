# NusaTrip: open trip dengan NARA AI

React + Tailwind · FastAPI · SQLite/PostgreSQL · LLM tool calling · InsightFace · faster-whisper · BeautifulSoup

## Menjalankan (Windows)
```bat
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python run.py
```
Mac/Linux: `source venv/bin/activate` dan `cp`. Buka http://localhost:8000.
Kamera dan mikrofon hanya jalan di `localhost` atau HTTPS.

Folder `app/dist` sudah jadi. Node.js hanya perlu jika mengubah tampilan:
`cd app && npm install && npm run build` (atau `npm run dev` di http://localhost:5173).

## Struktur
| Folder | Isi |
|---|---|
| app/ | Frontend React |
| src/api | Endpoint FastAPI (dokumentasi di /docs) |
| src/agent | NARA AI (tool calling + mode aturan) |
| src/perception | Wajah dan suara |
| src/scraper | Scraper berita |
| data/ | 30 paket demo, skema, sumber berita |
| scripts/ | Metrik F1/FAR/FRR, WER, SUS |

## Fitur tambahan di luar rancangan
Sisa kursi per tanggal, rencana perjalanan per hari, bandingkan 3 paket, favorit,
jawaban dibacakan, mode aturan tanpa API key, halaman admin (`/#admin`) dengan ekspor CSV.

## Sebelum dipakai pelanggan sungguhan
- Ganti data demo di `scripts/make_packages.py` (harga, jadwal, kuota), lalu jalankan skripnya dan hapus `data/nusatrip.db`
  **hanya jika belum ada pesanan asli**. Jika sudah ada, ubah lewat database.
- Model InsightFace pralatih hanya untuk riset non-komersial. Untuk usaha komersial, minta lisensi atau matikan fitur wajah.
- Data pemesan dan wajah adalah data pribadi (UU PDP 27/2022): tulis kebijakan privasi dan hapus data yang tak lagi dipakai.
- Pasang HTTPS, ADMIN_TOKEN panjang, dan cadangkan database. Gunakan PostgreSQL.
- Pembatas permintaan dan kunci kuota bekerja per proses: jalankan 1 worker.
- Ambil berita seperlunya (judul, ringkasan, tautan) dan patuhi ketentuan tiap situs.
"# nusatrip" 
