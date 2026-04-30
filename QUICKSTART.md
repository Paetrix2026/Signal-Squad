# ⚡ SignalAhead - Quick Start Guide

Get up and running in **5 minutes**!

---

## 🎯 What You Need

- ✅ **Node.js 18+** - [Download](https://nodejs.org/)
- ✅ **Python 3.9+** - [Download](https://python.org/)
- ✅ **5 minutes** of your time

---

## 🚀 Start in 3 Steps

### Step 1: Run the Startup Script

#### On Windows:
```bash
start-all.bat
```

#### On macOS/Linux:
```bash
chmod +x start-all.sh
./start-all.sh
```

### Step 2: Wait

The script will:
- ✅ Install all dependencies
- ✅ Start backend on port 8000
- ✅ Start frontend on port 3000
- ✅ Open your browser

### Step 3: Explore!

**Your browser will open automatically to:**
http://localhost:3000

---

## 📌 Important URLs

Once running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Main application |
| **Backend** | http://localhost:8000 | API server |
| **API Docs** | http://localhost:8000/docs | Interactive API documentation |
| **Dashboard** | http://localhost:3000/dashboard | Analytics dashboard |
| **Review Queue** | http://localhost:3000/review-queue | AI processing view |
| **Velocity** | http://localhost:3000/velocity | Spike prediction |
| **Autopsy** | http://localhost:3000/autopsy | Root cause analysis |
| **Radar** | http://localhost:3000/radar | Competitor comparison |

---

## 🔧 Manual Setup (If Scripts Don't Work)

### Backend (Terminal 1)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt
python run.py
```

### Frontend (Terminal 2)

```bash
npm install
npm run dev
```

---

## ✅ Verify It's Working

### Check Backend
Open: http://localhost:8000/api/health

Should see:
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "reviews_in_memory": 5247
}
```

### Check Frontend
Open: http://localhost:3000

Should see the SignalAhead homepage with:
- ✅ 4 Engine cards (Velocity, Autopsy, Radar, AI Auto-Decision)
- ✅ Smooth animations
- ✅ Functional navigation

---

## 🐛 Common Issues

### "Port already in use"

**Backend (8000):**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:8000 | xargs kill -9
```

**Frontend (3000):**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9
```

### "Module not found"

**Backend:**
```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

**Frontend:**
```bash
rm -rf node_modules package-lock.json
npm install
```

### Frontend shows "Using mock data"

This means the backend isn't running or frontend can't connect.

**Fix:**
1. Check backend is running: http://localhost:8000/api/health
2. Check `.env.local` has:
   ```
   NEXT_PUBLIC_USE_BACKEND=true
   NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
   ```
3. Restart frontend: `npm run dev`

---

## 🎯 What to Show Judges

### 1. **Real-Time AI Processing**
Go to: http://localhost:3000/review-queue
- Shows 5,247 reviews
- Sentiment analysis
- Sarcasm detection
- Bot filtering
- Live processing simulation

### 2. **Interactive Dashboard**
Go to: http://localhost:3000/dashboard
- Real-time statistics
- Brand comparisons (Samsung vs Apple)
- Charts and visualizations

### 3. **Velocity Engine**
Go to: http://localhost:3000/velocity
- Complaint spike predictions
- Packaging issue at 50% (CRITICAL)
- Real-time monitoring

### 4. **API Documentation**
Go to: http://localhost:8000/docs
- Interactive Swagger UI
- Try all endpoints live
- See request/response schemas

### 5. **Multi-Platform Reviews**
Check API: http://localhost:8000/api/reviews
- Reviews from 7 platforms
- Amazon, Flipkart, Google, Best Buy, Twitter, Reddit
- Realistic text for each platform

---

## 🏆 Key Features to Highlight

1. **5,247 Realistic Reviews** from 7 platforms
2. **Advanced NLP** - Sentiment, sarcasm, bot detection
3. **Multilingual** - English + Hindi support
4. **Real-Time** - WebSocket streaming, live updates
5. **Production-Ready** - Full stack, CORS, documentation
6. **4 Specialized Engines** - Velocity, Autopsy, Radar, AI

---

## 📊 Quick API Test

```bash
# Get all reviews
curl http://localhost:8000/api/reviews | json_pp

# Get Samsung reviews only
curl "http://localhost:8000/api/reviews?brand=Samsung" | json_pp

# Get sarcastic reviews
curl "http://localhost:8000/api/reviews?type=sarcasm&limit=10" | json_pp

# Get statistics
curl http://localhost:8000/api/stats | json_pp
```

---

## 🎉 Success Checklist

- ✅ Backend running on http://localhost:8000
- ✅ Frontend running on http://localhost:3000
- ✅ API docs accessible at http://localhost:8000/docs
- ✅ Can see 5,247 reviews in Review Queue
- ✅ Dashboard shows statistics and charts
- ✅ All 4 engines accessible
- ✅ No console errors

---

## 📞 Need Help?

- **Setup Issues**: See [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed troubleshooting
- **Backend Details**: See [backend/README.md](backend/README.md)
- **API Questions**: Check http://localhost:8000/docs

---

## 🚀 Next Steps

1. **Explore all pages** - Dashboard, Review Queue, Velocity, Autopsy, Radar
2. **Test API endpoints** - Use the interactive docs
3. **Check the data** - Review the 5,247 realistic reviews
4. **Read the code** - See how everything works
5. **Deploy** - Follow deployment guide in SETUP_GUIDE.md

---

<div align="center">

**You're all set! 🎉**

Show the judges what you've built!

</div>
