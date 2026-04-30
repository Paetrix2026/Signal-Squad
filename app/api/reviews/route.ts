import { NextResponse } from "next/server";
import { getReviewsData, calculateStats } from "@/lib/reviews-data";
import { API_CONFIG, fetchReviews } from "@/lib/api-config";

const simulateNetworkDelay = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function GET() {
  try {
    // If backend is enabled, proxy the request to FastAPI
    if (API_CONFIG.USE_BACKEND) {
      const data = await fetchReviews();
      return NextResponse.json(data);
    }

    // Otherwise use mock data (default behavior)
    await simulateNetworkDelay(250);
    const reviews = getReviewsData();
    const stats = calculateStats(reviews);

    return NextResponse.json({
      reviews,
      stats,
    });
  } catch (error) {
    console.error("Error fetching reviews:", error);

    // Fallback to mock data if backend fails
    const reviews = getReviewsData();
    const stats = calculateStats(reviews);

    return NextResponse.json(
      {
        reviews,
        stats,
        warning: "Using mock data - backend connection failed",
      },
      { status: 200 },
    );
  }
}
