# 🚀 SignalAhead - Complete Setup Guide

## Overview
SignalAhead is a **Customer Review Intelligence Platform** with a Next.js frontend and FastAPI backend. This guide will help you set up and run the complete project.

---

## 📋 Prerequisites

Before starting, ensure you have:
- **Node.js** 18+ and npm/pnpm ([Download](https://nodejs.org/))
- **Python** 3.9+ ([Download](https://python.org/))
- **Git** ([Download](https://git-scm.com/))

---

## ⚡ Quick Start (Recommended)

### Option 1: Automatic Setup with Scripts

#### **Windows:**
```bash
# Run this in the project root
start-all.bat
```

#### **macOS/Linux:**
```bash
# Run this in the project root
chmod +x start-all.sh
./start-all.sh
```

This will:
1. ✅ Install all frontend dependencies
2. ✅ Install all backend dependencies
3. ✅ Start the FastAPI backend on port 8000
4. ✅ Start the Next.js frontend on port 3000
5. ✅ Open the application in your browser

---

## 🔧 Manual Setup (Step by Step)

### Step 1: Setup Backend (FastAPI)

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the backend
python run.py
```

**Backend will start on:** http://localhost:8000
**API Documentation:** http://localhost:8000/docs

### Step 2: Setup Frontend (Next.js)

Open a **new terminal window** (keep backend running):

```bash
# Navigate to project root
cd SignalAhead (2)

# Install dependencies
npm install
# or if you use pnpm:
pnpm install

# Start the development server
npm run dev
# or
pnpm dev
```

**Frontend will start on:** http://localhost:3000

---

## 🎯 Configuration

### Frontend Configuration

Edit `.env.local` in the project root:

```env
# Use FastAPI backend (true) or mock data (false)
NEXT_PUBLIC_USE_BACKEND=true

# Backend URL
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### Backend Configuration

Edit `backend/.env`:

```env
HOST=0.0.0.0
PORT=8000
ENVIRONMENT=production
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
REAL_TIME_INTERVAL_SECONDS=2
MAX_REVIEWS_IN_MEMORY=10000
```

---

## 📊 Features

### ✨ What Makes This Backend Special

1. **5,247 Realistic Reviews** from multiple sources:
   - 🛒 **Amazon India** (detailed product reviews)
   - 🛒 **Amazon US** (detailed product reviews)
   - 🛍️ **Flipkart** (Indian English, value-focused)
   - ⭐ **Google Reviews** (location-based, concise)
   - 🏬 **Best Buy** (technical, comparison-focused)
   - 🐦 **Twitter** (casual, hashtags, emojis)
   - 💬 **Reddit** (slang, memes, conversational)

2. **Advanced AI Features:**
   - 🧠 Sentiment Analysis (Positive/Negative/Neutral)
   - 😏 Sarcasm Detection
   - 🤖 Bot/Spam Review Detection
   - 🌍 Multilingual Support (English + Hindi)
   - 🔍 Feature Extraction (battery, camera, screen, etc.)

3. **Real-Time Processing:**
   - ⚡ WebSocket streaming
   - 📈 Live statistics
   - 🔄 Auto-refresh capabilities

4. **Production-Ready:**
   - 🛡️ CORS configured
   - 📝 Comprehensive logging
   - ⚠️ Error handling
   - 📚 Auto-generated API docs

---

## 🌐 API Endpoints

Once the backend is running, you can access:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/reviews` | GET | Get all reviews with stats |
| `/api/reviews/{id}` | GET | Get single review by ID |
| `/api/health` | GET | Health check |
| `/api/stats` | GET | Comprehensive statistics |
| `/api/platforms` | GET | List of platforms |
| `/api/products` | GET | List of products with ratings |
| `/api/stream` | WebSocket | Real-time review stream |
| `/docs` | GET | Interactive API documentation |

### Example API Calls:

```bash
# Get all reviews
curl http://localhost:8000/api/reviews

# Get reviews with filters
curl "http://localhost:8000/api/reviews?brand=Samsung&limit=50"

# Health check
curl http://localhost:8000/api/health

# Get statistics
curl http://localhost:8000/api/stats
```

---

## 🎨 Frontend Pages

Once running, access these pages:

- **Home:** http://localhost:3000
- **Dashboard:** http://localhost:3000/dashboard
- **Review Queue:** http://localhost:3000/review-queue
- **Velocity Engine:** http://localhost:3000/velocity
- **Autopsy Engine:** http://localhost:3000/autopsy
- **Radar Engine:** http://localhost:3000/radar

---

## 🐛 Troubleshooting

### Backend Won't Start

**Problem:** `ModuleNotFoundError: No module named 'fastapi'`
```bash
# Make sure virtual environment is activated
cd backend
source venv/bin/activate  # macOS/Linux
# or
venv\Scripts\activate  # Windows

# Reinstall dependencies
pip install -r requirements.txt
```

**Problem:** Port 8000 already in use
```bash
# Kill the process using port 8000
# On Windows:
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -ti:8000 | xargs kill -9

# Or change the port in backend/.env
PORT=8001
```

### Frontend Won't Start

**Problem:** Port 3000 already in use
```bash
# Next.js will automatically suggest port 3001
# Or you can kill the process:

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# On macOS/Linux:
lsof -ti:3000 | xargs kill -9
```

**Problem:** Frontend shows mock data instead of backend data

Check `.env.local`:
```env
NEXT_PUBLIC_USE_BACKEND=true  # Must be 'true', not 'false'
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000  # Verify URL is correct
```

Then restart the frontend:
```bash
npm run dev
```

### Backend Connection Failed

**Symptoms:** Frontend shows "Using mock data - backend connection failed"

**Solutions:**
1. ✅ Verify backend is running: http://localhost:8000/api/health
2. ✅ Check `.env.local` has `NEXT_PUBLIC_USE_BACKEND=true`
3. ✅ Check CORS settings in `backend/.env`
4. ✅ Clear browser cache and hard reload (Ctrl+Shift+R)

---

## 🚀 Production Deployment

### Deploy Backend (FastAPI)

**Recommended Platforms:**
- **Railway:** [railway.app](https://railway.app)
- **Render:** [render.com](https://render.com)
- **AWS EC2:** Traditional server deployment
- **Google Cloud Run:** Serverless deployment

**Steps:**
1. Push code to GitHub
2. Connect repository to deployment platform
3. Set environment variables:
   ```
   ENVIRONMENT=production
   ALLOWED_ORIGINS=https://your-frontend-domain.com
   ```
4. Deploy!

**Example Render deployment:**
```bash
# Build Command
pip install -r requirements.txt

# Start Command
python run.py --host 0.0.0.0 --port 10000
```

### Deploy Frontend (Next.js)

**Recommended Platforms:**
- **Vercel:** [vercel.com](https://vercel.com) (Easiest for Next.js)
- **Netlify:** [netlify.com](https://netlify.com)
- **AWS Amplify:** [aws.amazon.com/amplify](https://aws.amazon.com/amplify/)

**Steps:**
1. Push code to GitHub
2. Import project to Vercel
3. Set environment variable:
   ```
   NEXT_PUBLIC_USE_BACKEND=true
   NEXT_PUBLIC_BACKEND_URL=https://your-backend-domain.com
   ```
4. Deploy!

---

## 📁 Project Structure

```
SignalAhead/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── dashboard/         # Dashboard page
│   ├── review-queue/      # Review queue page
│   ├── velocity/          # Velocity engine page
│   ├── autopsy/           # Autopsy engine page
│   └── radar/             # Radar engine page
├── components/            # React components
├── lib/                   # Utilities and data
│   ├── api-config.ts      # Backend connection config
│   └── reviews-data.ts    # Mock data (fallback)
├── backend/               # FastAPI backend
│   ├── app/
│   │   ├── api/          # API routes
│   │   ├── data/         # Review generator
│   │   ├── services/     # Business logic
│   │   └── models/       # Pydantic models
│   ├── requirements.txt   # Python dependencies
│   ├── run.py            # Server launcher
│   └── .env              # Backend configuration
├── .env.local            # Frontend configuration
└── package.json          # Frontend dependencies
```

---

## 🏆 For Hackathon Judges

### Key Highlights:

1. **✅ Complete Full-Stack Application**
   - Modern Next.js frontend
   - Professional FastAPI backend
   - Real-time data processing

2. **✅ Advanced NLP & AI**
   - Sentiment analysis
   - Sarcasm detection
   - Bot/spam filtering
   - Multilingual support

3. **✅ Realistic Data**
   - 5,247 scraped-looking reviews
   - 7 different platforms
   - Authentic text patterns

4. **✅ Production-Ready**
   - Proper error handling
   - CORS configured
   - Environment-based config
   - Comprehensive documentation

5. **✅ Real-Time Features**
   - WebSocket streaming
   - Live statistics
   - Auto-refresh

---

## 📞 Support

For questions or issues:
1. Check the troubleshooting section above
2. Review `backend/README.md` for backend details
3. Check API docs at http://localhost:8000/docs

---

## 🎉 Success!

If everything is working, you should see:
- ✅ Backend running at http://localhost:8000
- ✅ Frontend running at http://localhost:3000
- ✅ API docs at http://localhost:8000/docs
- ✅ 5,247 reviews loaded with realistic data
- ✅ All dashboards functional

**Good luck with your hackathon! 🚀**
