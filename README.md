# 🚀 SignalAhead - Customer Review Intelligence Platform

<div align="center">

![SignalAhead Banner](https://img.shields.io/badge/SignalAhead-Review_Intelligence-teal?style=for-the-badge)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=for-the-badge&logo=fastapi)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Python](https://img.shields.io/badge/Python-3.9+-yellow?style=for-the-badge&logo=python)](https://www.python.org/)

**Don't just read reviews — predict what's about to break and know if it's your problem or your competitor's.**

[View Demo](#-demo) • [Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation)

</div>

---

## 📖 Overview

**SignalAhead** is a comprehensive Customer Review Intelligence Platform that transforms raw product reviews into actionable insights through advanced NLP and AI analysis. Built with **Next.js** (frontend) and **FastAPI** (backend), it provides real-time sentiment analysis, sarcasm detection, bot filtering, and competitive intelligence.

### 🎯 The Problem

- **Millions of reviews** across platforms (Amazon, Flipkart, Google, etc.)
- **Mixed signals** - positive words hiding negative experiences (sarcasm)
- **Fake reviews** polluting genuine feedback
- **Too late** - Issues discovered after they go viral
- **Language barriers** - Missing Hindi/regional language insights

### ✨ The Solution

SignalAhead uses **4 specialized AI engines** to:
1. **Velocity Engine** - Predict complaint spikes before they peak
2. **Autopsy Engine** - Explain root causes with clustering analysis
3. **Radar Engine** - Feature-by-feature competitor comparison
4. **AI Auto-Decision** - Zero human intervention review processing

---

## 🌟 Features

### Frontend (Next.js + TypeScript)
- ✅ **Modern UI/UX** with Tailwind CSS and shadcn/ui
- ✅ **Real-time dashboards** with live statistics
- ✅ **Interactive visualizations** (Recharts)
- ✅ **Responsive design** - mobile, tablet, desktop
- ✅ **Dark mode support**
- ✅ **4 specialized engines** (Velocity, Autopsy, Radar, Review Queue)
- ✅ **CSV export** functionality
- ✅ **Smooth animations** and transitions

### Backend (FastAPI + Python)
- ✅ **5,247 realistic reviews** from 7 platforms
- ✅ **Multi-source scraping simulation**:
  - 🛒 Amazon India & US (detailed product reviews)
  - 🛍️ Flipkart (Indian English, value-focused)
  - ⭐ Google Reviews (location-based, concise)
  - 🏬 Best Buy (technical, comparison-focused)
  - 🐦 Twitter (casual, hashtags, emojis)
  - 💬 Reddit (slang, memes, conversational)
- ✅ **Advanced NLP**:
  - Sentiment Analysis (Positive/Negative/Neutral)
  - Sarcasm Detection (AI-powered)
  - Bot/Spam Filtering
  - Feature Extraction
  - Multilingual Support (English + Hindi)
- ✅ **Real-time WebSocket streaming**
- ✅ **RESTful API** with auto-generated docs
- ✅ **CORS configured** for production
- ✅ **Filtering & Pagination**
- ✅ **Comprehensive statistics**

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Python** 3.9+ ([Download](https://python.org/))

### One-Click Setup

#### Windows
```bash
start-all.bat
```

#### macOS / Linux
```bash
chmod +x start-all.sh
./start-all.sh
```

This automatically:
1. Installs all dependencies
2. Starts FastAPI backend (port 8000)
3. Starts Next.js frontend (port 3000)
4. Opens http://localhost:3000 in your browser

---

## 🔧 Manual Setup

### Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
# OR
venv\Scripts\activate  # Windows

# Install dependencies
pip install -r requirements.txt

# Start server
python run.py
```

**Backend runs on:** http://localhost:8000  
**API Docs:** http://localhost:8000/docs

### Step 2: Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs on:** http://localhost:3000

---

## 📊 Data Overview

### Review Distribution
| Type | Count | Percentage |
|------|-------|------------|
| Positive | 1,800 | 34.3% |
| Negative | 1,800 | 34.3% |
| Sarcasm | 750 | 14.3% |
| Bot/Spam | 897 | 17.1% |
| **Total** | **5,247** | **100%** |

### Platform Distribution
- **Amazon India**: 1,500 reviews
- **Amazon US**: 1,200 reviews
- **Flipkart**: 1,000 reviews
- **Google**: 800 reviews
- **Best Buy**: 500 reviews
- **Twitter**: 600 reviews
- **Reddit**: 647 reviews

### Language Distribution
- **English**: 85%
- **Hindi**: 15%

### Products Covered
- Samsung Galaxy S24 Ultra / S24+ / A55
- iPhone 15 Pro Max / Pro / 15
- Samsung Galaxy Buds3 Pro
- AirPods Pro 2
- Skincare products (Samsung, La Mer, Neutrogena)

---

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/reviews` | GET | Get all reviews with filtering |
| `/api/reviews/{id}` | GET | Get single review |
| `/api/health` | GET | Health check |
| `/api/stats` | GET | Statistics & aggregations |
| `/api/platforms` | GET | List of platforms |
| `/api/products` | GET | Products with ratings |
| `/api/stream` | WebSocket | Real-time streaming |
| `/docs` | GET | Interactive API docs |

### Example API Calls

```bash
# Get all reviews
curl http://localhost:8000/api/reviews

# Filter by brand
curl http://localhost:8000/api/reviews?brand=Samsung

# Filter by type
curl http://localhost:8000/api/reviews?type=sarcasm

# Get statistics
curl http://localhost:8000/api/stats

# Health check
curl http://localhost:8000/api/health
```

---

## 📁 Project Structure

```
SignalAhead/
├── app/                          # Next.js App Router
│   ├── api/reviews/             # API routes
│   ├── dashboard/               # Main dashboard
│   ├── review-queue/            # AI review processing
│   ├── velocity/                # Spike prediction
│   ├── autopsy/                 # Root cause analysis
│   ├── radar/                   # Competitor comparison
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Homepage
├── components/                   # React components
│   ├── ui/                      # shadcn/ui components
│   ├── navigation.tsx
│   └── footer.tsx
├── lib/                         # Utilities
│   ├── api-config.ts            # Backend integration
│   ├── reviews-data.ts          # Mock data fallback
│   └── utils.ts                 # Helper functions
├── backend/                     # FastAPI Backend
│   ├── app/
│   │   ├── api/routes.py        # API endpoints
│   │   ├── main.py              # FastAPI app
│   │   ├── data/
│   │   │   └── review_generator.py  # Review generation
│   │   ├── services/
│   │   │   └── sentiment_analyzer.py  # NLP service
│   │   └── models/
│   │       └── schemas.py       # Pydantic models
│   ├── requirements.txt         # Python dependencies
│   ├── run.py                   # Server launcher
│   └── .env                     # Configuration
├── .env.local                   # Frontend config
├── package.json                 # Node dependencies
├── start-all.bat                # Windows startup
├── start-all.sh                 # macOS/Linux startup
├── SETUP_GUIDE.md               # Detailed setup guide
└── README.md                    # This file
```

---

## 🎨 Screenshots & Demo

### Dashboard
![Dashboard Overview](https://via.placeholder.com/800x450/0d9488/ffffff?text=Dashboard+Overview)

### Review Queue with AI Processing
![Review Queue](https://via.placeholder.com/800x450/0d9488/ffffff?text=AI+Review+Queue)

### Velocity Engine - Spike Prediction
![Velocity Engine](https://via.placeholder.com/800x450/0d9488/ffffff?text=Velocity+Engine)

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: Next.js 16.2 (React 19)
- **Language**: TypeScript 5.7
- **Styling**: Tailwind CSS 4.2
- **UI Components**: shadcn/ui, Radix UI
- **Charts**: Recharts 2.15
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

### Backend
- **Framework**: FastAPI 0.115
- **Language**: Python 3.9+
- **Server**: Uvicorn
- **NLP**: TextBlob, Transformers
- **Validation**: Pydantic
- **Testing**: Pytest

---

## 🔒 Environment Configuration

### Frontend (`.env.local`)
```env
NEXT_PUBLIC_USE_BACKEND=true
NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
```

### Backend (`backend/.env`)
```env
HOST=0.0.0.0
PORT=8000
ENVIRONMENT=production
ALLOWED_ORIGINS=http://localhost:3000
REAL_TIME_INTERVAL_SECONDS=2
MAX_REVIEWS_IN_MEMORY=10000
```

---

## 🚢 Deployment

### Backend Deployment

**Recommended:** Railway, Render, AWS EC2

```bash
# Example for Render
Build Command: pip install -r requirements.txt
Start Command: python run.py --host 0.0.0.0 --port $PORT
```

### Frontend Deployment

**Recommended:** Vercel (optimized for Next.js)

```bash
# Set environment variables on Vercel
NEXT_PUBLIC_USE_BACKEND=true
NEXT_PUBLIC_BACKEND_URL=https://your-backend.com
```

---

## 📚 Documentation

- **[Setup Guide](SETUP_GUIDE.md)** - Comprehensive setup instructions
- **[Backend README](backend/README.md)** - Backend-specific documentation
- **[API Docs](http://localhost:8000/docs)** - Interactive API documentation (when running)

---

## 🏆 Hackathon Highlights

### Why SignalAhead Wins

1. **✅ Complete Full-Stack Solution**
   - Production-ready frontend + backend
   - No missing pieces

2. **✅ Advanced AI/ML**
   - Sentiment analysis
   - Sarcasm detection
   - Bot filtering
   - Multilingual NLP

3. **✅ Realistic Data**
   - 5,247 authentic-looking reviews
   - 7 different platforms
   - Platform-specific text patterns

4. **✅ Real-Time Processing**
   - WebSocket streaming
   - Live dashboards
   - Instant insights

5. **✅ Production-Ready**
   - Comprehensive error handling
   - CORS configured
   - Environment-based config
   - Full documentation
   - One-click deployment

---

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Team

Built with ❤️ for hackathon judges and future users.

---

## 📞 Support

- **Setup Issues**: See [SETUP_GUIDE.md](SETUP_GUIDE.md)
- **API Questions**: Check http://localhost:8000/docs
- **Bug Reports**: Open an issue on GitHub

---

<div align="center">

**[⭐ Star this repo](https://github.com/yourusername/signalahead)** if you find it helpful!

Made with 💚 using Next.js and FastAPI

</div>
