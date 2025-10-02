# Admission ML App

This is a machine learning powered admission recommendation website.

## How to Deploy

### Backend (Render)
1. Push the project to GitHub.
2. Go to Render → New Web Service → connect repo.
3. Start command:
   ```
   uvicorn main:app --host 0.0.0.0 --port 10000
   ```

### Frontend (Vercel)
1. Go to Vercel → New Project → select repo.
2. Set root directory to `frontend`.
3. Add environment variable:
   ```
   VITE_API_URL = https://your-backend-on-render.com
   ```
4. Deploy.

Replace dummy model with your own by updating `model.pkl`.
