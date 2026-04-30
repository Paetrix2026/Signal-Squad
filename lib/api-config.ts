/**
 * Backend API Configuration
 * Switch between mock data and real backend easily
 */

export const API_CONFIG = {
  // Set to true to use FastAPI backend, false for mock data
  USE_BACKEND: process.env.NEXT_PUBLIC_USE_BACKEND === 'true',

  // Backend URL (update this to your deployed backend URL for production)
  BACKEND_URL: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8000',

  // API endpoints
  ENDPOINTS: {
    REVIEWS: '/api/reviews',
    HEALTH: '/api/health',
    STATS: '/api/stats',
    STREAM: '/api/stream', // WebSocket endpoint
  },

  // Request timeout
  TIMEOUT: 30000, // 30 seconds
}

/**
 * Get full API URL for an endpoint
 */
export function getApiUrl(endpoint: keyof typeof API_CONFIG.ENDPOINTS): string {
  return `${API_CONFIG.BACKEND_URL}${API_CONFIG.ENDPOINTS[endpoint]}`
}

/**
 * Fetch reviews from backend or mock data
 */
export async function fetchReviews() {
  if (!API_CONFIG.USE_BACKEND) {
    // Use mock data from reviews-data.ts
    const { getReviewsData, calculateStats } = await import('./reviews-data')
    const reviews = getReviewsData()
    const stats = calculateStats(reviews)
    return { reviews, stats }
  }

  // Fetch from FastAPI backend
  const response = await fetch(getApiUrl('REVIEWS'), {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    throw new Error(`Backend error: ${response.status} ${response.statusText}`)
  }

  return await response.json()
}

/**
 * Check backend health
 */
export async function checkBackendHealth() {
  if (!API_CONFIG.USE_BACKEND) {
    return { status: 'ok', mode: 'mock' }
  }

  try {
    const response = await fetch(getApiUrl('HEALTH'), {
      method: 'GET',
      signal: AbortSignal.timeout(5000), // 5 second timeout for health check
    })

    if (!response.ok) {
      return { status: 'error', mode: 'backend' }
    }

    const data = await response.json()
    return { status: 'ok', mode: 'backend', ...data }
  } catch (error) {
    console.error('Backend health check failed:', error)
    return { status: 'error', mode: 'backend', error: String(error) }
  }
}
