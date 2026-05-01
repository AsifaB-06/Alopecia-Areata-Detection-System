# Deploy Backend on Render (for Vercel frontend)

Use this guide to make `https://alopeciadetectionsystem.vercel.app` call a live FastAPI backend for prediction.

## 1) Push project to GitHub

Render deploys from GitHub, so make sure your latest code is pushed.

## 2) Create Render Web Service

In Render:

- New -> Web Service
- Connect your GitHub repo
- Choose these values:

### Basic

- **Name**: `alopecia-backend` (or any name)
- **Root Directory**: `backend`
- **Environment**: `Python 3`
- **Plan**: Free (or paid if you want better cold start/performance)

### Build + Start

- **Build Command**:

```bash
pip install --upgrade pip && pip install -r requirements.txt
```

- **Start Command**:

```bash
uvicorn server:app --host 0.0.0.0 --port $PORT
```

## 3) Add Render Environment Variables

Set these in Render -> Service -> Environment:

- `MONGO_URL` = your MongoDB connection string
- `DB_NAME` = `alopecia_detection`
- `CORS_ORIGINS` = `https://alopeciadetectionsystem.vercel.app`

If you also test locally, you can allow multiple origins:

```text
https://alopeciadetectionsystem.vercel.app,http://localhost:3000
```

## 4) Verify backend is live

After deploy succeeds, open:

```text
https://<your-render-service>.onrender.com/api/
```

Expected response:

```json
{"message":"Alopecia Areata Detection API","status":"active"}
```

## 5) Connect Vercel frontend to Render backend

In Vercel -> Project -> Settings -> Environment Variables:

- `REACT_APP_BACKEND_URL` = `https://<your-render-service>.onrender.com`

Then redeploy the frontend.

## 6) Retest upload/predict flow

1. Open `https://alopeciadetectionsystem.vercel.app`
2. Click **Start Analysis**
3. Upload image and submit
4. Prediction should return risk + heatmap

---

## Common issues

- **Still shows "Analysis failed"**:
  - check browser DevTools -> Network -> `/api/analyze` request URL
  - it must point to your Render domain, not the Vercel domain
- **500 from backend**:
  - check Render logs
  - confirm `MONGO_URL` is valid and MongoDB IP/network rules allow Render
- **CORS error**:
  - make sure `CORS_ORIGINS` contains the exact Vercel URL (including `https://`)

