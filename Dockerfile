FROM node:22-slim AS web
WORKDIR /app
COPY app/ .
COPY data/packages.json /data/packages.json
RUN npm ci && npm run build

FROM python:3.11-slim
WORKDIR /srv
RUN apt-get update && apt-get install -y --no-install-recommends build-essential libgl1 libglib2.0-0 && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ src/
COPY data/packages.json data/sources.json data/
COPY --from=web /app/dist app/dist
EXPOSE 7860
CMD ["uvicorn", "src.api.main:app", "--host", "0.0.0.0", "--port", "7860", "--proxy-headers"]
