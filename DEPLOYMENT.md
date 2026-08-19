# Deployment Guide: AdivasiKala (PS-02)

This guide provides step-by-step instructions for deploying **AdivasiKala (आदिवासी कला)** to production cloud platforms or container environments.

---

## Option 1: Free 1-Click Cloud Deployment on Render (Recommended)

Render offers a generous free tier for Python/FastAPI web services with automatic SSL and continuous deployment from GitHub.

### Steps:
1. Initialize git and push this repository to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AdivasiKala PS-02 Tribal Marketplace"
   git remote add origin https://github.com/YOUR_USERNAME/adivasikala.git
   git branch -M main
   git push -u origin main
   ```
2. Go to **[render.com](https://render.com)** and sign in.
3. Click **New +** $\to$ **Web Service**.
4. Select your GitHub repository.
5. Render will automatically detect `render.yaml` and configure:
   - **Environment:** `Python 3`
   - **Build Command:** `pip install -r requirements.txt && python database.py`
   - **Start Command:** `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. Click **Deploy Web Service**. Your live URL will be ready at:
   `https://adivasikala-tribal-marketplace.onrender.com`

---

## Option 2: Deploy on Railway

1. Sign in at **[railway.app](https://railway.app)**.
2. Click **New Project** $\to$ **Deploy from GitHub repo**.
3. Select this repository.
4. Railway will automatically detect the `Procfile` and `requirements.txt` and deploy the service instantly with a public `.up.railway.app` URL.

---

## Option 3: Deploy on Hugging Face Spaces (FastAPI Free Host)

1. Create a new Space at **[huggingface.co/spaces](https://huggingface.co/spaces)**.
2. Choose **SDK: Docker** or **FastAPI**.
3. Clone the space repo and copy all files from this directory.
4. Push to Hugging Face Spaces. It will build and run automatically.

---

## Option 4: Docker Container Deployment

If running on your own VPS / Cloud server (DigitalOcean, AWS EC2, GCP, or Azure VM):

### Build and Run with Docker:
```bash
# Build the Docker image
docker build -t adivasikala:latest .

# Run the container on port 8000
docker run -d -p 8000:8000 --name adivasikala-app adivasikala:latest
```

### Or using Docker Compose:
```bash
docker compose up -d
```

Access the app at `http://YOUR_SERVER_IP:8000`.

---

## Option 5: Local Production Run with Uvicorn

To run locally in multi-worker production mode:

```bash
# Install dependencies
pip install -r requirements.txt

# Run server
python main.py
```
Or:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

Access the application at **`http://127.0.0.1:8000`**.
