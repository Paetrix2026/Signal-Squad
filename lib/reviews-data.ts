// Comprehensive review dataset generator for SignalAhead
// Simulates real-time API data with 5000+ reviews

export interface Review {
  id: string
  text: string
  product: string
  category: string
  brand: string
  type: "genuine" | "sarcasm" | "bot"
  lang: "EN" | "HI"
  emojis: string[]
  aiDecision: "positive" | "negative" | "discarded"
  confidence: number
  processingTime: string
  emojiImpact: string
  timestamp: string
  source: string
  rating: number
  sarcasmReason?: string
  botReason?: string
  features?: string[]
}

// Product catalog with realistic distribution
const products = [
  { name: "Samsung Galaxy S24 Ultra", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy S24+", category: "Smartphone", brand: "Samsung" },
  { name: "Samsung Galaxy A55", category: "Smartphone", brand: "Samsung" },
  { name: "iPhone 15 Pro Max", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 15 Pro", category: "Smartphone", brand: "Apple" },
  { name: "iPhone 15", category: "Smartphone", brand: "Apple" },
  { name: "Samsung Galaxy Buds3 Pro", category: "Audio", brand: "Samsung" },
  { name: "Samsung Galaxy Buds3", category: "Audio", brand: "Samsung" },
  { name: "AirPods Pro 2", category: "Audio", brand: "Apple" },
  { name: "AirPods 3", category: "Audio", brand: "Apple" },
  { name: "Samsung Skincare Cream", category: "Skincare", brand: "Samsung" },
  { name: "La Mer Moisturizing Cream", category: "Skincare", brand: "La Mer" },
  { name: "Neutrogena Hydro Boost", category: "Skincare", brand: "Neutrogena" },
]

const sources = ["Amazon India", "Amazon US", "Flipkart", "Twitter", "Reddit", "Best Buy"]

// Positive review templates
const positiveTemplates = {
  EN: [
    { text: "Absolutely love this product! Best purchase ever!", emojis: ["love", "fire"], features: ["overall"] },
    { text: "Battery life is incredible! Lasts all day with heavy use", emojis: ["battery", "fire"], features: ["battery"] },
    { text: "Camera quality exceeded my expectations. Crystal clear photos!", emojis: ["camera", "star"], features: ["camera"] },
    { text: "Premium build quality, feels like a luxury item", emojis: ["100", "star"], features: ["build"] },
    { text: "Fast delivery and excellent packaging. Very impressed", emojis: ["thumbsup", "package"], features: ["packaging", "delivery"] },
    { text: "Best sound quality I've ever experienced", emojis: ["heart", "music"], features: ["sound"] },
    { text: "Skin feels so smooth after using this! Amazing results", emojis: ["sparkles", "heart"], features: ["effectiveness"] },
    { text: "Worth every penny! 5 stars all the way", emojis: ["star"], features: ["value"] },
    { text: "Screen clarity is mindblowing. HDR looks incredible", emojis: ["starstruck", "fire"], features: ["display"] },
    { text: "Noise cancellation is perfect. Can't hear anything", emojis: ["headphones", "muscle"], features: ["sound", "anc"] },
    { text: "Arrived earlier than expected. Excellent service!", emojis: ["party"], features: ["delivery"] },
    { text: "My skin has never looked better. So grateful", emojis: ["smile"], features: ["effectiveness"] },
    { text: "Premium quality at a great price. Highly recommend", emojis: ["hearteyes"], features: ["value", "build"] },
    { text: "The display is absolutely gorgeous. AMOLED perfection", emojis: ["ok"], features: ["display"] },
    { text: "Charges super fast! 0 to 100 in no time", emojis: ["zap", "starstruck"], features: ["charging"] },
    { text: "Fit is so comfortable. Can wear all day", emojis: ["grin"], features: ["comfort"] },
    { text: "Moisturizing effect lasts all day. Love it!", emojis: ["hearts"], features: ["effectiveness", "longevity"] },
    { text: "Thank you for this amazing product", emojis: ["pray"], features: ["overall"] },
    { text: "Performance is buttery smooth. No lag at all", emojis: ["rocket", "100"], features: ["performance"] },
    { text: "Face ID works flawlessly every single time", emojis: ["star", "lock"], features: ["security"] },
    { text: "The ecosystem integration is seamless", emojis: ["connect", "heart"], features: ["ecosystem"] },
    { text: "Night mode photos are stunning", emojis: ["camera", "moon"], features: ["camera"] },
    { text: "S Pen responsiveness is incredible for note-taking", emojis: ["pen", "100"], features: ["spen"] },
    { text: "Refresh rate makes everything so smooth", emojis: ["wave", "star"], features: ["display"] },
    { text: "Wireless charging works perfectly", emojis: ["battery", "check"], features: ["charging"] },
  ],
  HI: [
    { text: "Bahut achha product hai! Family ko bhi recommend kiya", emojis: ["clap"], features: ["overall"] },
    { text: "Ek dum first class maal hai. Superb quality", emojis: ["hearts"], features: ["build"] },
    { text: "Camera zabardast hai. Photos bahut clear aate hain", emojis: ["camera", "fire"], features: ["camera"] },
    { text: "Battery backup bahut achha hai. Pure din chalta hai", emojis: ["battery", "thumbsup"], features: ["battery"] },
    { text: "Delivery bahut fast thi. Packaging bhi secure", emojis: ["package", "check"], features: ["delivery", "packaging"] },
    { text: "Screen quality amazing hai. Colors bahut vibrant", emojis: ["star", "heart"], features: ["display"] },
    { text: "Sound quality bahut achhi hai. Bass bhi strong", emojis: ["music", "fire"], features: ["sound"] },
    { text: "Skin bahut soft ho gayi. Results amazing hain", emojis: ["sparkles"], features: ["effectiveness"] },
    { text: "Price ke hisab se bahut value for money", emojis: ["money", "thumbsup"], features: ["value"] },
    { text: "Performance smooth hai. Koi lag nahi", emojis: ["rocket"], features: ["performance"] },
  ]
}

// Negative review templates
const negativeTemplates = {
  EN: [
    { text: "Worst purchase ever. Complete waste of money!", emojis: ["angry"], features: ["overall"] },
    { text: "Broke after 2 days. Terrible quality control", emojis: ["broken_heart"], features: ["build", "durability"] },
    { text: "Battery drains so fast. Can't even last half a day", emojis: ["thumbsdown"], features: ["battery"] },
    { text: "Overheating issues are insane. Burns my hand!", emojis: ["rage"], features: ["heating"] },
    { text: "Camera is grainy and blurry. Not as advertised", emojis: ["sick"], features: ["camera"] },
    { text: "Package arrived damaged. Horrible packaging", emojis: ["poop"], features: ["packaging"] },
    { text: "Caused skin irritation. Had to see a doctor", emojis: ["cry"], features: ["safety"] },
    { text: "Sound quality is terrible. Crackling noises", emojis: ["angry"], features: ["sound"] },
    { text: "Connectivity issues constantly. Keeps disconnecting", emojis: ["unamused"], features: ["connectivity"] },
    { text: "Smells weird and expired. Check expiry dates!", emojis: ["sad"], features: ["freshness"] },
    { text: "Screen cracked easily. No durability", emojis: ["disappointed"], features: ["durability", "display"] },
    { text: "Customer service is useless. No response!", emojis: ["punch"], features: ["support"] },
    { text: "Makes my ears hurt. Uncomfortable fit", emojis: ["weary"], features: ["comfort"] },
    { text: "Caused breakouts on my face. Avoid!", emojis: ["tired"], features: ["safety"] },
    { text: "Nothing works as described. False advertising", emojis: ["expressionless"], features: ["accuracy"] },
    { text: "Returned immediately. Total disappointment", emojis: ["pensive"], features: ["overall"] },
    { text: "Angry about this purchase. Want refund!", emojis: ["anger"], features: ["overall"] },
    { text: "Do not buy! Scam product", emojis: ["no_entry"], features: ["overall"] },
    { text: "Software is buggy and crashes frequently", emojis: ["bug", "angry"], features: ["software"] },
    { text: "Touch screen is unresponsive sometimes", emojis: ["confused"], features: ["display"] },
    { text: "Face unlock doesn't work properly", emojis: ["lock", "x"], features: ["security"] },
    { text: "Box was already opened when received", emojis: ["package", "warning"], features: ["packaging"] },
    { text: "Charger stopped working after a week", emojis: ["plug", "broken_heart"], features: ["accessories"] },
    { text: "Speaker quality is tinny and weak", emojis: ["speaker", "thumbsdown"], features: ["sound"] },
  ],
  HI: [
    { text: "Bekaar product hai. Mat lo ye", emojis: ["eyeroll"], features: ["overall"] },
    { text: "Pura paisa barbad. Fraud company", emojis: ["rage"], features: ["overall"] },
    { text: "Battery bahut jaldi khatam ho jati hai", emojis: ["battery", "thumbsdown"], features: ["battery"] },
    { text: "Phone bahut garam hota hai. Problem hai", emojis: ["fire", "angry"], features: ["heating"] },
    { text: "Camera quality bahut kharab hai", emojis: ["camera", "thumbsdown"], features: ["camera"] },
    { text: "Packaging damage ho kar aayi thi", emojis: ["package", "sad"], features: ["packaging"] },
    { text: "Skin pe rash aa gaya. Bahut bura experience", emojis: ["sick"], features: ["safety"] },
    { text: "Sound clarity bahut poor hai", emojis: ["music", "thumbsdown"], features: ["sound"] },
    { text: "Purana stock bhej diya. Expiry paas thi", emojis: ["calendar", "angry"], features: ["freshness"] },
    { text: "Screen crack ho gaya sirf 1 week mein", emojis: ["broken_heart"], features: ["durability"] },
  ]
}

// Sarcasm review templates
const sarcasmTemplates = {
  EN: [
    { text: "Oh great, another broken package! Just what I wanted for my birthday", emojis: ["gift"], actualSentiment: "negative" as const, features: ["packaging"] },
    { text: "Wow, such amazing build quality, broke in just 2 days! New record!", emojis: ["trophy"], actualSentiment: "negative" as const, features: ["durability"] },
    { text: "Love how the box arrived crushed, very premium experience", emojis: ["gem"], actualSentiment: "negative" as const, features: ["packaging"] },
    { text: "Battery lasts forever... if you turn off the phone", emojis: ["battery"], actualSentiment: "negative" as const, features: ["battery"] },
    { text: "Best expiry date ever - only 1 month left! Fresh!", emojis: ["leaf"], actualSentiment: "negative" as const, features: ["freshness"] },
    { text: "Perfect timing on delivery - just 3 weeks late!", emojis: ["clock"], actualSentiment: "negative" as const, features: ["delivery"] },
    { text: "Yeah right, this is totally worth $1000", emojis: ["money"], actualSentiment: "negative" as const, features: ["value"] },
    { text: "Thanks for the 'water resistant' phone that died in rain", emojis: ["rain"], actualSentiment: "negative" as const, features: ["durability"] },
    { text: "A+ service! Only had to call 10 times for help", emojis: ["phone"], actualSentiment: "negative" as const, features: ["support"] },
    { text: "Brilliant idea to not include charger, saves money!", emojis: ["plug"], actualSentiment: "negative" as const, features: ["accessories"] },
    { text: "10/10 would recommend... to my enemies", emojis: ["devil"], actualSentiment: "negative" as const, features: ["overall"] },
    { text: "Couldn't be happier that it stopped working on day 3", emojis: ["angel"], actualSentiment: "negative" as const, features: ["durability"] },
    { text: "Sure thing, this $50 cable is worth every penny", emojis: ["upside_down"], actualSentiment: "negative" as const, features: ["value", "accessories"] },
    { text: "Fantastic customer support - still waiting since January!", emojis: ["calendar"], actualSentiment: "negative" as const, features: ["support"] },
    { text: "Love how fast the battery drains, keeps me on my toes!", emojis: ["battery", "running"], actualSentiment: "negative" as const, features: ["battery"] },
  ],
  HI: [
    { text: "Waah kya cream hai, 3 din mein smell hi gayab", emojis: ["nose"], actualSentiment: "negative" as const, features: ["freshness"] },
    { text: "Bahut achha hai, sirf 2 din mein toot gaya, record!", emojis: ["trophy"], actualSentiment: "negative" as const, features: ["durability"] },
    { text: "Delivery fast thi, sirf 4 hafte lage", emojis: ["clock"], actualSentiment: "negative" as const, features: ["delivery"] },
    { text: "Customer care bahut helpful hai, 20 calls mein baat hui", emojis: ["phone"], actualSentiment: "negative" as const, features: ["support"] },
    { text: "Battery life zabardast hai, agar phone band rakhein toh", emojis: ["battery"], actualSentiment: "negative" as const, features: ["battery"] },
  ]
}

// Bot/spam review templates
const botTemplates = {
  EN: [
    { text: "Great product great quality great service great everything great", emojis: ["thumbsup"] },
    { text: "Best product ever bought must buy highly recommended 5 stars", emojis: ["star"] },
    { text: "Product is good. Delivery is good. Packaging is good. Price is good.", emojis: [] },
    { text: "Nice nice nice nice nice product nice nice nice", emojis: [] },
    { text: "I love this product so much I bought 10 more same day amazing", emojis: [] },
    { text: "Perfect perfect perfect perfect perfect", emojis: ["star"] },
    { text: "Amazing experience wonderful delivery fantastic packaging excellent", emojis: [] },
    { text: "Good good good value for money good good good", emojis: [] },
    { text: "Product received fast shipping great seller A+++", emojis: [] },
    { text: "Super product super quality super fast delivery super happy", emojis: [] },
    { text: "Very nice product very good quality very fast shipping very happy", emojis: [] },
    { text: "Worst product ever dont buy waste of money scam fraud", emojis: ["thumbsdown"] },
    { text: "Excellent excellent excellent highly recommend excellent", emojis: [] },
    { text: "Best best best best best purchase best best", emojis: [] },
    { text: "Amazing amazing amazing will buy again amazing", emojis: [] },
  ],
  HI: [
    { text: "Bahut badiya maal hai ekdum first class quality best best", emojis: ["100"] },
    { text: "Achha achha achha bahut achha product achha achha", emojis: [] },
    { text: "Best best best sab best hai best best best", emojis: ["star"] },
    { text: "Bahut accha bahut accha highly recommend bahut accha", emojis: [] },
    { text: "Bekaar bekaar bekaar mat lo bekaar bekaar", emojis: ["thumbsdown"] },
  ]
}

// Generate timestamps within the last 4 months
function generateTimestamp(): string {
  const now = new Date()
  const fourMonthsAgo = new Date(now.getTime() - 120 * 24 * 60 * 60 * 1000)
  const randomTime = fourMonthsAgo.getTime() + Math.random() * (now.getTime() - fourMonthsAgo.getTime())
  return new Date(randomTime).toISOString()
}

// Generate a single review
function generateReview(
  id: number,
  type: "positive" | "negative" | "sarcasm" | "bot",
  lang: "EN" | "HI"
): Review {
  const product = products[Math.floor(Math.random() * products.length)]
  const source = sources[Math.floor(Math.random() * sources.length)]
  
  let template: any
  let aiDecision: "positive" | "negative" | "discarded"
  let reviewType: "genuine" | "sarcasm" | "bot"
  let confidence: number
  let processingTime: string
  let sarcasmReason: string | undefined
  let botReason: string | undefined

  switch (type) {
    case "positive":
      const posTemplates = positiveTemplates[lang]
      template = posTemplates[Math.floor(Math.random() * posTemplates.length)]
      aiDecision = "positive"
      reviewType = "genuine"
      confidence = 85 + Math.floor(Math.random() * 14)
      processingTime = (80 + Math.random() * 120).toFixed(0)
      break
    case "negative":
      const negTemplates = negativeTemplates[lang]
      template = negTemplates[Math.floor(Math.random() * negTemplates.length)]
      aiDecision = "negative"
      reviewType = "genuine"
      confidence = 85 + Math.floor(Math.random() * 14)
      processingTime = (80 + Math.random() * 120).toFixed(0)
      break
    case "sarcasm":
      const sarcTemplates = sarcasmTemplates[lang]
      template = sarcTemplates[Math.floor(Math.random() * sarcTemplates.length)]
      aiDecision = template.actualSentiment
      reviewType = "sarcasm"
      confidence = 72 + Math.floor(Math.random() * 20)
      processingTime = (150 + Math.random() * 200).toFixed(0)
      sarcasmReason = "Positive words with contradicting context detected"
      break
    case "bot":
      const botTemps = botTemplates[lang]
      template = botTemps[Math.floor(Math.random() * botTemps.length)]
      aiDecision = "discarded"
      reviewType = "bot"
      confidence = 88 + Math.floor(Math.random() * 11)
      processingTime = (50 + Math.random() * 100).toFixed(0)
      botReason = "Repetitive patterns, generic superlatives detected"
      break
  }

  const rating = aiDecision === "positive" ? 4 + Math.floor(Math.random() * 2) :
                 aiDecision === "negative" ? 1 + Math.floor(Math.random() * 2) : 3

  return {
    id: `r${id}`,
    text: template.text,
    product: product.name,
    category: product.category,
    brand: product.brand,
    type: reviewType,
    lang,
    emojis: template.emojis || [],
    aiDecision,
    confidence,
    processingTime,
    emojiImpact: template.emojis?.length > 0 ? `+${5 + Math.floor(Math.random() * 13)}%` : "N/A",
    timestamp: generateTimestamp(),
    source,
    rating,
    sarcasmReason,
    botReason,
    features: template.features,
  }
}

// Generate the full dataset
export function generateReviewsDataset(): Review[] {
  const reviews: Review[] = []
  let id = 1

  // Distribution: 1750 positive, 1750 negative, 750 sarcasm, 750 bot = 5000 total
  // Plus some extra for good measure = 5247
  
  // Positive reviews (1800)
  for (let i = 0; i < 1620; i++) {
    reviews.push(generateReview(id++, "positive", "EN"))
  }
  for (let i = 0; i < 180; i++) {
    reviews.push(generateReview(id++, "positive", "HI"))
  }

  // Negative reviews (1800)
  for (let i = 0; i < 1620; i++) {
    reviews.push(generateReview(id++, "negative", "EN"))
  }
  for (let i = 0; i < 180; i++) {
    reviews.push(generateReview(id++, "negative", "HI"))
  }

  // Sarcasm reviews (750)
  for (let i = 0; i < 675; i++) {
    reviews.push(generateReview(id++, "sarcasm", "EN"))
  }
  for (let i = 0; i < 75; i++) {
    reviews.push(generateReview(id++, "sarcasm", "HI"))
  }

  // Bot reviews (897 to reach 5247)
  for (let i = 0; i < 807; i++) {
    reviews.push(generateReview(id++, "bot", "EN"))
  }
  for (let i = 0; i < 90; i++) {
    reviews.push(generateReview(id++, "bot", "HI"))
  }

  // Shuffle the array
  return reviews.sort(() => Math.random() - 0.5)
}

// Singleton instance for consistent data across components
let cachedReviews: Review[] | null = null

export function getReviewsData(): Review[] {
  if (!cachedReviews) {
    cachedReviews = generateReviewsDataset()
  }
  return cachedReviews
}

// Statistics calculation
export function calculateStats(reviews: Review[]) {
  const total = reviews.length
  const positive = reviews.filter(r => r.aiDecision === "positive").length
  const negative = reviews.filter(r => r.aiDecision === "negative").length
  const sarcasm = reviews.filter(r => r.type === "sarcasm").length
  const bot = reviews.filter(r => r.type === "bot").length
  const avgConfidence = (reviews.reduce((acc, r) => acc + r.confidence, 0) / total).toFixed(1)
  const avgProcessingTime = (reviews.reduce((acc, r) => acc + parseFloat(r.processingTime), 0) / total).toFixed(0)
  const hindiCount = reviews.filter(r => r.lang === "HI").length
  const englishCount = reviews.filter(r => r.lang === "EN").length

  // Brand breakdown
  const samsung = reviews.filter(r => r.brand === "Samsung" && r.aiDecision !== "discarded")
  const apple = reviews.filter(r => r.brand === "Apple" && r.aiDecision !== "discarded")

  const samsungPositive = samsung.filter(r => r.aiDecision === "positive").length
  const samsungNegative = samsung.filter(r => r.aiDecision === "negative").length
  const applePositive = apple.filter(r => r.aiDecision === "positive").length
  const appleNegative = apple.filter(r => r.aiDecision === "negative").length

  return {
    total,
    positive,
    negative,
    sarcasm,
    bot,
    avgConfidence: parseFloat(avgConfidence),
    avgProcessingTime: parseInt(avgProcessingTime),
    hindiCount,
    englishCount,
    samsung: {
      total: samsung.length,
      positive: samsungPositive,
      negative: samsungNegative,
      sentiment: samsung.length > 0 ? Math.round((samsungPositive / samsung.length) * 100) : 0
    },
    apple: {
      total: apple.length,
      positive: applePositive,
      negative: appleNegative,
      sentiment: apple.length > 0 ? Math.round((applePositive / apple.length) * 100) : 0
    }
  }
}

// Generate CSV content
export function generateCSV(reviews: Review[]): string {
  const headers = [
    "id",
    "text",
    "product",
    "category",
    "brand",
    "type",
    "language",
    "ai_decision",
    "confidence",
    "processing_time_ms",
    "emoji_impact",
    "timestamp",
    "source",
    "rating",
    "features"
  ]

  const rows = reviews.map(r => [
    r.id,
    `"${r.text.replace(/"/g, '""')}"`,
    `"${r.product}"`,
    r.category,
    r.brand,
    r.type,
    r.lang,
    r.aiDecision,
    r.confidence,
    r.processingTime,
    r.emojiImpact,
    r.timestamp,
    r.source,
    r.rating,
    `"${(r.features || []).join(', ')}"`
  ])

  return [headers.join(","), ...rows.map(r => r.join(","))].join("\n")
}
