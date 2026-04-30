# SignalAhead Backend API

AI-Powered Review Analysis System - FastAPI Backend

## 🚀 Features

- **5247 Realistic Reviews** generated from multiple platforms
- **Multi-platform Support**: Amazon India, Amazon US, Flipkart, Google, Best Buy, Twitter, Reddit
- **AI-Powered Analysis**: Sentiment analysis, sarcasm detection, bot identification
- **Real-time Streaming**: WebSocket support for live review updates
- **Comprehensive Statistics**: Detailed analytics and insights
- **REST API**: Full CRUD operations with filtering and pagination
- **Interactive Documentation**: Auto-generated Swagger UI and ReDoc

## 📊 Review Distribution

- **1800** Positive reviews
- **1800** Negative reviews
- **750** Sarcasm reviews
- **897** Bot reviews
- **Total: 5247** reviews

## 🛠️ Tech Stack

- **FastAPI** - Modern, fast web framework
- **Pydantic** - Data validation using Python type annotations
- **Uvicorn** - Lightning-fast ASGI server
- **WebSockets** - Real-time communication
- **Python 3.10+** - Latest Python features

## 📦 Installation

### Prerequisites

- Python 3.10 or higher
- pip (Python package manager)

### Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment** (recommended)
   ```bash
   python -m venv venv
   
   # Activate on Windows
   venv\Scripts\activate
   
   # Activate on macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

## 🎯 Quick Start

### Development Mode

```bash
python run.py
```

The server will start on `http://localhost:8000` with auto-reload enabled.

### Production Mode

```bash
python run.py --prod
```

### Custom Configuration

```bash
# Custom port
python run.py --port 8080

# Custom host
python run.py --host 0.0.0.0

# Multiple workers (production)
python run.py --prod --workers 4

# Custom log level
python run.py --log-level debug
```

### All Available Options

```bash
python run.py --help
```

## 📚 API Endpoints

### Health Check

```http
GET /health
GET /api/health
```

Returns server health status and basic information.

### Get All Reviews

```http
GET /api/reviews
```

**Query Parameters:**
- `limit` (int, optional): Maximum number of reviews to return
- `offset` (int, optional): Number of reviews to skip
- `brand` (string, optional): Filter by brand (Samsung, Apple, etc.)
- `category` (string, optional): Filter by category (smartphone, earbuds, skincare)
- `review_type` (string, optional): Filter by type (genuine, sarcasm, bot)
- `ai_decision` (string, optional): Filter by AI decision (positive, negative, discarded)
- `source` (string, optional): Filter by platform source

**Example:**
```bash
curl "http://localhost:8000/api/reviews?brand=Samsung&limit=10"
```

### Get Single Review

```http
GET /api/reviews/{review_id}
```

Returns a specific review by ID.

### Get Statistics

```http
GET /api/stats
```

Returns comprehensive analytics and statistics for all reviews.

### Get Platforms

```http
GET /api/platforms
```

Returns list of all review platforms with counts.

### Get Products

```http
GET /api/products
```

Returns list of all products with metadata and ratings.

### WebSocket Stream

```http
WS /api/stream
```

Real-time review streaming via WebSocket.

**JavaScript Example:**
```javascript
const ws = new WebSocket('ws://localhost:8000/api/stream');

ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Received:', data);
};
```

## 📖 API Documentation

Once the server is running, visit:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **Root Info**: http://localhost:8000/

## 🏗️ Project Structure

```
backend/
├── app/
│   ├── __init__.py           # Package initialization
│   ├── main.py               # FastAPI application entry point
│   ├── api/
│   │   └── routes.py         # API route definitions
│   ├── data/
│   │   └── review_generator.py  # Review generation logic
│   ├── models/
│   │   └── schemas.py        # Pydantic models
│   └── services/             # Business logic services
├── run.py                    # Server launcher script
├── requirements.txt          # Python dependencies
└── README.md                 # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the backend directory (optional):

```env
# Server Configuration
HOST=0.0.0.0
PORT=8000
LOG_LEVEL=info

# CORS Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

# Application Settings
APP_NAME=SignalAhead API
VERSION=1.0.0
```

### CORS Configuration

The API is pre-configured to accept requests from:
- `http://localhost:3000` (Next.js default)
- `http://localhost:3001`
- `http://localhost:5173` (Vite default)

To add more origins, edit `app/main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://your-production-domain.com",
    ],
    ...
)
```

## 🧪 Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:8000/api/health

# Get all reviews
curl http://localhost:8000/api/reviews

# Get reviews with filters
curl "http://localhost:8000/api/reviews?brand=Samsung&limit=5"

# Get statistics
curl http://localhost:8000/api/stats

# Get platforms
curl http://localhost:8000/api/platforms

# Get products
curl http://localhost:8000/api/products
```

### Using Python

```python
import requests

# Get reviews
response = requests.get('http://localhost:8000/api/reviews')
data = response.json()
print(f"Total reviews: {data['stats']['total']}")

# Get filtered reviews
response = requests.get(
    'http://localhost:8000/api/reviews',
    params={'brand': 'Samsung', 'limit': 10}
)
reviews = response.json()['reviews']
```

### Using JavaScript/Fetch

```javascript
// Get reviews
fetch('http://localhost:8000/api/reviews')
  .then(response => response.json())
  .then(data => {
    console.log(`Total reviews: ${data.stats.total}`);
    console.log(`Reviews:`, data.reviews);
  });

// Get filtered reviews
fetch('http://localhost:8000/api/reviews?brand=Apple&limit=10')
  .then(response => response.json())
  .then(data => console.log(data));
```

## 📊 Review Data Model

```typescript
{
  id: string;                    // Unique identifier
  text: string;                  // Review text
  product: string;               // Product name
  category: string;              // Product category
  brand: string;                 // Brand name
  type: "genuine" | "sarcasm" | "bot";
  lang: "EN" | "HI";            // Language
  emojis: string[];             // Array of emojis
  aiDecision: "positive" | "negative" | "discarded";
  confidence: number;            // 0.0 - 1.0
  processingTime: string;        // e.g., "123ms"
  emojiImpact: string;          // Emoji sentiment impact
  timestamp: string;             // ISO 8601 format
  source: string;                // Platform source
  rating: number;                // 1-5 stars
  sarcasmReason?: string;       // Optional
  botReason?: string;           // Optional
  features?: string[];          // Product features
}
```

## 🎨 Products Covered

### Smartphones
- Samsung Galaxy S24 Ultra
- Samsung Galaxy S24+
- Samsung Galaxy A55
- iPhone 15 Pro Max
- iPhone 15 Pro
- iPhone 15

### Earbuds
- Galaxy Buds2 Pro
- AirPods Pro 2

### Skincare
- Cetaphil Gentle Cleanser
- Neutrogena Hydro Boost

## 🌐 Platforms

- **Amazon India** (25%)
- **Amazon US** (22%)
- **Flipkart** (18%)
- **Google** (12%)
- **Best Buy** (10%)
- **Twitter** (8%)
- **Reddit** (5%)

## 🔍 Features in Detail

### AI Analysis
- **Sentiment Detection**: Positive, Negative, or Discarded
- **Sarcasm Detection**: Identifies sarcastic reviews with reasons
- **Bot Detection**: Flags suspicious bot-generated reviews
- **Confidence Scores**: AI confidence ratings (0.70 - 0.98)

### Platform-Specific Text
- **Amazon**: Detailed, structured reviews
- **Google**: Short, concise feedback
- **Twitter**: Brief with hashtags and emojis
- **Reddit**: Casual, conversational tone
- **Best Buy**: Store-focused experience

### Timestamp Distribution
- **70%** from last 30 days
- **20%** from 1-2 months ago
- **10%** from 2-4 months ago

## 🚨 Troubleshooting

### Port Already in Use

```bash
# Use a different port
python run.py --port 8080
```

### Import Errors

Make sure you're in the backend directory and virtual environment is activated:

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### CORS Issues

Check that your frontend origin is listed in the `allow_origins` in `app/main.py`.

## 📝 License

MIT License - See LICENSE file for details

## 👥 Support

For issues and questions:
- Email: support@signalahead.com
- Documentation: http://localhost:8000/docs

---

**Built with ❤️ using FastAPI**
