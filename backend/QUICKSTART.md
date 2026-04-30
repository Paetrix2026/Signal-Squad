# 🚀 SignalAhead Backend - Quick Start Guide

Get the SignalAhead API up and running in under 2 minutes!

## ⚡ Super Quick Start

### Option 1: Automatic Setup (Recommended)

**On Windows:**
```bash
start.bat
```

**On macOS/Linux:**
```bash
./start.sh
```

That's it! The script will automatically:
- ✓ Check Python installation
- ✓ Create virtual environment
- ✓ Install all dependencies
- ✓ Start the server

### Option 2: Manual Setup

```bash
# 1. Create virtual environment
python -m venv venv

# 2. Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run the server
python run.py
```

## 🎯 Access the API

Once the server is running, you can access:

- **API Root**: http://localhost:8000
- **Interactive Docs (Swagger)**: http://localhost:8000/docs
- **Alternative Docs (ReDoc)**: http://localhost:8000/redoc
- **Health Check**: http://localhost:8000/api/health
- **Get Reviews**: http://localhost:8000/api/reviews

## 📊 Test the API

### Browser
Simply open: http://localhost:8000/api/reviews

### cURL
```bash
curl http://localhost:8000/api/reviews?limit=5
```

### Python
```python
import requests
response = requests.get('http://localhost:8000/api/reviews')
print(response.json())
```

### JavaScript
```javascript
fetch('http://localhost:8000/api/reviews')
  .then(res => res.json())
  .then(data => console.log(data));
```

## 🎨 Key Features Available

### 1. Get All Reviews
```
GET /api/reviews
```
Returns all 5247 reviews with statistics

### 2. Filter Reviews
```
GET /api/reviews?brand=Samsung&limit=10
GET /api/reviews?category=smartphone
GET /api/reviews?review_type=sarcasm
GET /api/reviews?ai_decision=positive
```

### 3. Get Statistics
```
GET /api/stats
```
Returns comprehensive analytics

### 4. Get Platforms
```
GET /api/platforms
```
Lists all review sources

### 5. Get Products
```
GET /api/products
```
Lists all products with ratings

### 6. WebSocket Stream
```
WS /api/stream
```
Real-time review streaming

## 🛠️ Advanced Options

### Custom Port
```bash
python run.py --port 8080
```

### Production Mode
```bash
python run.py --prod
```

### Multiple Workers
```bash
python run.py --prod --workers 4
```

### Debug Mode
```bash
python run.py --log-level debug
```

## 📝 Data Overview

**Total Reviews**: 5247
- ✅ 1800 Positive
- ❌ 1800 Negative
- 😏 750 Sarcasm
- 🤖 897 Bot

**Platforms**:
- Amazon India (25%)
- Amazon US (22%)
- Flipkart (18%)
- Google (12%)
- Best Buy (10%)
- Twitter (8%)
- Reddit (5%)

**Products**:
- Samsung Galaxy S24 Ultra, S24+, A55
- iPhone 15 Pro Max, 15 Pro, 15
- Galaxy Buds2 Pro, AirPods Pro 2
- Skincare products

## 🔧 Troubleshooting

### Port Already in Use
```bash
python run.py --port 8080
```

### Python Not Found
Install Python 3.10+ from https://python.org

### Dependencies Installation Failed
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Module Not Found Errors
Make sure virtual environment is activated:
```bash
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate
```

## 🎉 Next Steps

1. **Explore the API Docs**: http://localhost:8000/docs
2. **Check the Full README**: See `README.md` for detailed documentation
3. **Test Different Endpoints**: Try filtering, pagination, and statistics
4. **Connect Your Frontend**: Update CORS settings in `app/main.py` if needed

## 💡 Tips

- Use `/docs` for interactive API testing
- Check `/api/health` to verify server status
- Use query parameters for filtering and pagination
- WebSocket endpoint at `/api/stream` for real-time data

## 📚 Learn More

- **Full Documentation**: `README.md`
- **API Schema**: `app/models/schemas.py`
- **Review Generator**: `app/data/review_generator.py`
- **Routes**: `app/api/routes.py`

---

**Need Help?**
- Check the full `README.md` for detailed information
- Visit the interactive docs at `/docs`
- Open an issue on GitHub

**Happy coding! 🚀**
