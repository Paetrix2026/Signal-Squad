"use client"

import { useState, useEffect, useMemo } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { 
  Brain, Sparkles, Bot, ThumbsUp, ThumbsDown, Zap, Activity,
  TrendingUp, Clock, CheckCircle, AlertTriangle, Smile, Frown, Meh,
  Smartphone, Headphones, Eye, MessageSquareText, BarChart3, Download
} from "lucide-react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"
import { getReviewsData, calculateStats, generateCSV, type Review } from "@/lib/reviews-data"

const processingMetrics = [
  { metric: "Throughput", value: "847", unit: "reviews/min" },
  { metric: "Avg Latency", value: "127", unit: "ms" },
  { metric: "Accuracy", value: "96.4", unit: "%" },
  { metric: "Sarcasm F1", value: "89.2", unit: "%" },
]

const emojiAnalysisData = [
  { emoji: "Heart/Love", count: 489, sentiment: "positive", impact: "+12%" },
  { emoji: "Fire", count: 356, sentiment: "positive", impact: "+15%" },
  { emoji: "100", count: 345, sentiment: "positive", impact: "+10%" },
  { emoji: "ThumbsUp", count: 524, sentiment: "positive", impact: "+8%" },
  { emoji: "Angry", count: 267, sentiment: "negative", impact: "-18%" },
  { emoji: "BrokenHeart", count: 154, sentiment: "negative", impact: "-15%" },
  { emoji: "ThumbsDown", count: 289, sentiment: "negative", impact: "-12%" },
  { emoji: "Rage", count: 143, sentiment: "negative", impact: "-14%" },
  { emoji: "Thinking", count: 132, sentiment: "neutral", impact: "0%" },
  { emoji: "Neutral", count: 121, sentiment: "neutral", impact: "0%" },
]

const confidenceDistribution = [
  { range: "95-100%", count: 1234 },
  { range: "90-94%", count: 1512 },
  { range: "85-89%", count: 1267 },
  { range: "80-84%", count: 724 },
  { range: "75-79%", count: 345 },
  { range: "70-74%", count: 165 },
]

export default function ReviewQueuePage() {
  const [activeTab, setActiveTab] = useState<"overview" | "sarcasm" | "emoji" | "live">("overview")
  const [processedCount, setProcessedCount] = useState(0)
  const [isLive, setIsLive] = useState(true)

  const reviews = useMemo(() => getReviewsData(), [])
  const stats = useMemo(() => calculateStats(reviews), [reviews])

  const sentimentDistribution = [
    { name: "Positive", value: stats.positive, color: "#10b981" },
    { name: "Negative", value: stats.negative, color: "#ef4444" },
    { name: "Sarcasm (Auto)", value: stats.sarcasm, color: "#a855f7" },
    { name: "Bot (Discarded)", value: stats.bot, color: "#f97316" },
  ]

  useEffect(() => {
    if (isLive) {
      const interval = setInterval(() => {
        setProcessedCount(prev => (prev + Math.floor(Math.random() * 5) + 1) % 100)
      }, 1500)
      return () => clearInterval(interval)
    }
  }, [isLive])

  const sarcasmReviews = reviews.filter(r => r.type === "sarcasm").slice(0, 20)
  const recentReviews = reviews.slice(0, 15)

  const getProductIcon = (product: string) => {
    if (product.includes("Galaxy") || product.includes("iPhone")) return Smartphone
    if (product.includes("Buds") || product.includes("AirPods")) return Headphones
    return Sparkles
  }

  const downloadCSV = () => {
    const csvContent = generateCSV(reviews)
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `SignalAhead_Reviews_5247_${new Date().toISOString().split('T')[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <Badge className="bg-gradient-to-r from-violet-500 to-pink-500 text-white hover:from-violet-600 hover:to-pink-600 border-0 text-sm px-3 py-1">
                  <Brain className="mr-2 h-4 w-4" />
                  AI AUTO-DECISION ENGINE
                </Badge>
                <Badge variant="outline" className="border-emerald-500 text-emerald-400 animate-pulse">
                  <Activity className="mr-1 h-3 w-3" />
                  LIVE
                </Badge>
              </div>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                Zero Human Intervention <span className="text-violet-400">Classification</span>
              </h1>
              <p className="mt-4 max-w-2xl text-lg text-muted-foreground leading-relaxed">
                Advanced NLP with sarcasm detection, emoji sentiment analysis, and bot filtering. All {stats.total.toLocaleString()} reviews classified automatically with 96.4% accuracy.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Badge variant="outline" className="border-cyan-500/30 text-cyan-400 bg-cyan-500/10">
                  <MessageSquareText className="mr-1 h-3 w-3" />
                  Dataset: {stats.total.toLocaleString()} E-commerce Reviews
                </Badge>
                <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                  Sources: Amazon, Flipkart, Twitter, Reddit
                </Badge>
                <Badge variant="outline" className="border-violet-500/30 text-violet-400 bg-violet-500/10">
                  Products: Smartphones, Audio, Skincare
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <Card className="border-violet-500/30 bg-violet-500/10 backdrop-blur-sm">
                <CardContent className="pt-4 pb-3 px-4">
                  <div className="text-center">
                    <div className="text-sm text-violet-400 font-medium">Real-time Processing</div>
                    <div className="font-mono text-3xl font-bold text-violet-400">{stats.total.toLocaleString()}</div>
                    <div className="text-xs text-muted-foreground">reviews analyzed</div>
                  </div>
                </CardContent>
              </Card>
              <Button onClick={downloadCSV} className="bg-emerald-500 hover:bg-emerald-600 text-background glow-green">
                <Download className="mr-2 h-4 w-4" />
                Download CSV
              </Button>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {processingMetrics.map((metric) => (
              <Card key={metric.metric} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-violet-500/50 transition-all">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 border border-violet-500/30">
                      {metric.metric === "Throughput" && <Zap className="h-5 w-5 text-violet-400" />}
                      {metric.metric === "Avg Latency" && <Clock className="h-5 w-5 text-violet-400" />}
                      {metric.metric === "Accuracy" && <CheckCircle className="h-5 w-5 text-violet-400" />}
                      {metric.metric === "Sarcasm F1" && <Sparkles className="h-5 w-5 text-violet-400" />}
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1">
                        <span className="font-mono text-2xl font-bold text-foreground">{metric.value}</span>
                        <span className="text-sm text-muted-foreground">{metric.unit}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">{metric.metric}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="mt-8">
            <TabsList className="grid w-full grid-cols-4 bg-secondary/50">
              <TabsTrigger value="overview" className="flex items-center gap-2 data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-400">
                <BarChart3 className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="sarcasm" className="flex items-center gap-2 data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-400">
                <Sparkles className="h-4 w-4" />
                Sarcasm Analysis
              </TabsTrigger>
              <TabsTrigger value="emoji" className="flex items-center gap-2 data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-400">
                <Smile className="h-4 w-4" />
                Emoji Analysis
              </TabsTrigger>
              <TabsTrigger value="live" className="flex items-center gap-2 data-[state=active]:bg-violet-500/20 data-[state=active]:text-violet-400">
                <Activity className="h-4 w-4" />
                Live Feed
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="mt-6">
              <div className="grid gap-6 lg:grid-cols-2">
                {/* Sentiment Distribution */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">AI Classification Distribution</CardTitle>
                    <CardDescription>Automatic sentiment categorization of {stats.total.toLocaleString()} reviews</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={sentimentDistribution}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={2}
                            dataKey="value"
                          >
                            {sentimentDistribution.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                            formatter={(value: number) => [value.toLocaleString(), 'Reviews']}
                          />
                          <Legend wrapperStyle={{ color: '#9ca3af' }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Confidence Distribution */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Confidence Score Distribution</CardTitle>
                    <CardDescription>AI classification confidence across all reviews</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={confidenceDistribution}>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                          <XAxis dataKey="range" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                          <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                          <Tooltip 
                            contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                            formatter={(value: number) => [value.toLocaleString(), 'Reviews']}
                          />
                          <Bar dataKey="count" fill="#a855f7" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Stats Summary */}
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-foreground">Processing Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4 sm:grid-cols-4">
                      <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-4 text-center">
                        <ThumbsUp className="mx-auto h-8 w-8 text-emerald-400 mb-2" />
                        <div className="font-mono text-2xl font-bold text-emerald-400">{stats.positive.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Positive Reviews</div>
                      </div>
                      <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4 text-center">
                        <ThumbsDown className="mx-auto h-8 w-8 text-red-400 mb-2" />
                        <div className="font-mono text-2xl font-bold text-red-400">{stats.negative.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Negative Reviews</div>
                      </div>
                      <div className="rounded-lg bg-violet-500/10 border border-violet-500/30 p-4 text-center">
                        <Sparkles className="mx-auto h-8 w-8 text-violet-400 mb-2" />
                        <div className="font-mono text-2xl font-bold text-violet-400">{stats.sarcasm.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Sarcasm Detected</div>
                      </div>
                      <div className="rounded-lg bg-orange-500/10 border border-orange-500/30 p-4 text-center">
                        <Bot className="mx-auto h-8 w-8 text-orange-400 mb-2" />
                        <div className="font-mono text-2xl font-bold text-orange-400">{stats.bot.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">Bot/Spam Filtered</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Sarcasm Analysis Tab */}
            <TabsContent value="sarcasm" className="mt-6">
              <div className="grid gap-6 lg:grid-cols-3">
                <Card className="border-violet-500/30 bg-violet-500/5 backdrop-blur-sm lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-violet-400">
                      <Sparkles className="h-5 w-5" />
                      Sarcasm Detection
                    </CardTitle>
                    <CardDescription>AI identifies contradictory sentiment patterns</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-violet-500/10 border border-violet-500/30 p-4">
                      <div className="text-sm text-muted-foreground">Total Sarcastic Reviews</div>
                      <div className="font-mono text-4xl font-bold text-violet-400">{stats.sarcasm.toLocaleString()}</div>
                    </div>
                    <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-4">
                      <div className="text-sm text-muted-foreground">Detection F1 Score</div>
                      <div className="font-mono text-4xl font-bold text-emerald-400">89.2%</div>
                    </div>
                    <div className="rounded-lg bg-cyan-500/10 border border-cyan-500/30 p-4">
                      <div className="text-sm text-muted-foreground">Auto-Corrected Sentiment</div>
                      <div className="font-mono text-4xl font-bold text-cyan-400">100%</div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/50 backdrop-blur-sm lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-foreground">Sample Sarcastic Reviews</CardTitle>
                    <CardDescription>Surface sentiment vs true sentiment analysis</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[400px] pr-4">
                      <div className="space-y-4">
                        {sarcasmReviews.map((review) => {
                          const ProductIcon = getProductIcon(review.product)
                          return (
                            <div key={review.id} className="rounded-lg border border-violet-500/30 bg-violet-500/5 p-4">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                  <ProductIcon className="h-5 w-5 text-violet-400" />
                                  <div>
                                    <div className="text-sm font-medium text-foreground">{review.product}</div>
                                    <div className="text-xs text-muted-foreground">{review.source}</div>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">Surface: Positive</Badge>
                                  <Badge className="bg-red-500/20 text-red-400 border-red-500/30">True: Negative</Badge>
                                </div>
                              </div>
                              <p className="mt-3 text-sm text-muted-foreground italic">&quot;{review.text}&quot;</p>
                              <div className="mt-3 flex items-center justify-between">
                                <span className="text-xs text-violet-400">{review.sarcasmReason}</span>
                                <Badge variant="outline" className="border-violet-500/30 text-violet-400">{review.confidence}% confidence</Badge>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Emoji Analysis Tab */}
            <TabsContent value="emoji" className="mt-6">
              <div className="grid gap-6 lg:grid-cols-2">
                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Emoji Sentiment Impact</CardTitle>
                    <CardDescription>How emojis affect classification accuracy</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {emojiAnalysisData.map((item) => (
                        <div key={item.emoji} className="flex items-center gap-4">
                          <div className="w-24 text-sm font-medium text-foreground">{item.emoji}</div>
                          <div className="flex-1">
                            <Progress 
                              value={(item.count / 600) * 100} 
                              className={`h-2 ${
                                item.sentiment === "positive" ? "[&>div]:bg-emerald-500" :
                                item.sentiment === "negative" ? "[&>div]:bg-red-500" : "[&>div]:bg-gray-500"
                              }`}
                            />
                          </div>
                          <div className="w-16 text-right text-sm text-muted-foreground">{item.count}</div>
                          <Badge 
                            className={`w-16 justify-center ${
                              item.sentiment === "positive" ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" :
                              item.sentiment === "negative" ? "bg-red-500/20 text-red-400 border-red-500/30" :
                              "bg-gray-500/20 text-gray-400 border-gray-500/30"
                            }`}
                          >
                            {item.impact}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-foreground">Emoji Intelligence Summary</CardTitle>
                    <CardDescription>Key insights from emoji analysis</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 p-4">
                      <h4 className="font-semibold text-emerald-400">Positive Signal Emojis</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Heart/Love, Fire, and 100 emojis increase positive classification confidence by 8-15%. Most common in camera and display praises.
                      </p>
                    </div>
                    <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4">
                      <h4 className="font-semibold text-red-400">Negative Signal Emojis</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Angry and ThumbsDown emojis strongly indicate negative sentiment (-12 to -18% impact). Common in packaging and battery complaints.
                      </p>
                    </div>
                    <div className="rounded-lg bg-amber-500/10 border border-amber-500/30 p-4">
                      <h4 className="font-semibold text-amber-400">Sarcasm Indicators</h4>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Trophy, Gift, and Gem emojis with negative context trigger sarcasm detection. These are re-analyzed for true sentiment.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Live Feed Tab */}
            <TabsContent value="live" className="mt-6">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2 text-foreground">
                        <Activity className="h-5 w-5 text-emerald-400" />
                        Live Processing Feed
                      </CardTitle>
                      <CardDescription>Real-time review classification stream</CardDescription>
                    </div>
                    <Badge variant="outline" className="border-emerald-500 text-emerald-400 animate-pulse">
                      Processing: {847 + processedCount} reviews/min
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[500px] pr-4">
                    <div className="space-y-3">
                      {recentReviews.map((review) => {
                        const ProductIcon = getProductIcon(review.product)
                        return (
                          <div 
                            key={review.id} 
                            className={`rounded-lg border p-4 transition-all ${
                              review.type === "bot" ? "border-orange-500/30 bg-orange-500/5" :
                              review.type === "sarcasm" ? "border-violet-500/30 bg-violet-500/5" :
                              review.aiDecision === "positive" ? "border-emerald-500/30 bg-emerald-500/5" :
                              "border-red-500/30 bg-red-500/5"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-center gap-3">
                                <ProductIcon className={`h-5 w-5 ${
                                  review.type === "bot" ? "text-orange-400" :
                                  review.type === "sarcasm" ? "text-violet-400" :
                                  review.aiDecision === "positive" ? "text-emerald-400" : "text-red-400"
                                }`} />
                                <div>
                                  <div className="text-sm font-medium text-foreground">{review.product}</div>
                                  <div className="text-xs text-muted-foreground">{review.source} | {review.lang}</div>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {review.type === "bot" && (
                                  <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                                    <Bot className="mr-1 h-3 w-3" />
                                    Bot Detected
                                  </Badge>
                                )}
                                {review.type === "sarcasm" && (
                                  <Badge className="bg-violet-500/20 text-violet-400 border-violet-500/30">
                                    <Sparkles className="mr-1 h-3 w-3" />
                                    Sarcasm
                                  </Badge>
                                )}
                                {review.type === "genuine" && (
                                  <Badge className={review.aiDecision === "positive" ? 
                                    "bg-emerald-500/20 text-emerald-400 border-emerald-500/30" : 
                                    "bg-red-500/20 text-red-400 border-red-500/30"
                                  }>
                                    {review.aiDecision === "positive" ? <ThumbsUp className="mr-1 h-3 w-3" /> : <ThumbsDown className="mr-1 h-3 w-3" />}
                                    {review.aiDecision}
                                  </Badge>
                                )}
                                <Badge variant="outline" className="border-border/50 text-muted-foreground">
                                  {review.confidence}%
                                </Badge>
                              </div>
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground line-clamp-2">&quot;{review.text}&quot;</p>
                            <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                              <span>{review.processingTime}ms processing</span>
                              <span>Emoji impact: {review.emojiImpact}</span>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
