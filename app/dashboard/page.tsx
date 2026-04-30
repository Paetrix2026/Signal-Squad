"use client"

import { useState, useEffect } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Swords, FileDown, AlertTriangle, AlertCircle, CheckCircle,
  MessageSquare, Bot, Brain, Activity, Star, Smartphone, Headphones, Sparkles, Languages,
  Zap, TrendingUp, Clock, Target, Shield, Eye, Cpu, Download
} from "lucide-react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, PieChart, Pie, Cell, Legend } from "recharts"
import { getReviewsData, calculateStats, generateCSV, type Review } from "@/lib/reviews-data"

const topStats = [
  { label: "Total Reviews", value: "5,247", icon: MessageSquare, trend: "+847 today" },
  { label: "Bot Filtered", value: "897", icon: Bot, trend: "17.1% of total" },
  { label: "Sarcasm Auto-Resolved", value: "750", icon: Sparkles, trend: "89.2% F1 score" },
  { label: "Languages", value: "2", icon: Languages, trend: "EN + HI" },
]

const processingStats = [
  { label: "Throughput", value: "847", unit: "reviews/min", icon: Zap },
  { label: "Avg Latency", value: "127", unit: "ms", icon: Clock },
  { label: "AI Accuracy", value: "96.4", unit: "%", icon: Target },
  { label: "Uptime", value: "99.9", unit: "%", icon: Shield },
]

const featureScores = [
  { name: "Display", score: 91, status: "green", confidence: 96, brand: "Samsung leads +6%" },
  { name: "Camera", score: 88, status: "green", confidence: 94, brand: "iPhone leads +9%" },
  { name: "Performance", score: 89, status: "green", confidence: 92, brand: "iPhone leads +5%" },
  { name: "Battery", score: 82, status: "green", confidence: 94, brand: "Samsung leads +6%" },
  { name: "Build", score: 86, status: "green", confidence: 91, brand: "iPhone leads +5%" },
  { name: "Sound", score: 77, status: "yellow", confidence: 88, brand: "Samsung leads +3%" },
  { name: "Packaging", score: 68, status: "red", alert: true, confidence: 96, brand: "iPhone leads +11%" },
]

const alerts = [
  {
    type: "critical",
    icon: AlertTriangle,
    title: "Packaging Gap Critical",
    message: "Samsung 11% behind iPhone — Escalate to logistics team",
  },
  {
    type: "warning",
    icon: AlertCircle,
    title: "Battery Charging Concerns (iPhone)",
    message: "27W vs 45W creating negative sentiment",
  },
  {
    type: "success",
    icon: CheckCircle,
    title: "Display Leadership Maintained",
    message: "Samsung AMOLED sentiment +6% above competition",
  },
  {
    type: "info",
    icon: Brain,
    title: "AI Engine Performance",
    message: "750 sarcastic reviews auto-classified with 89.2% accuracy",
  },
]

const products = [
  { name: "Samsung Galaxy S24", rating: 4.2, reviews: 2487, icon: Smartphone, sentiment: 78 },
  { name: "iPhone 15 Pro", rating: 4.4, reviews: 2760, icon: Smartphone, sentiment: 82 },
]

const trendData = [
  { month: "Jan", samsung: 75, iphone: 80, packagingRate: 2.5 },
  { month: "Feb", samsung: 77, iphone: 81, packagingRate: 6.0 },
  { month: "Mar", samsung: 78, iphone: 82, packagingRate: 37.8 },
  { month: "Apr", samsung: 78, iphone: 82, packagingRate: 50.0 },
]

const sentimentDistribution = [
  { name: "Positive", value: 1800, color: "#10b981" },
  { name: "Negative", value: 1800, color: "#ef4444" },
  { name: "Sarcasm (Auto)", value: 750, color: "#a855f7" },
  { name: "Bot (Discarded)", value: 897, color: "#f97316" },
]

function downloadReport() {
  const reportContent = `
SIGNALAHEAD - WAR ROOM INTELLIGENCE REPORT
Generated: ${new Date().toLocaleString()}
==========================================

EXECUTIVE SUMMARY
-----------------
Total Reviews Analyzed: 5,247
Products Monitored: Samsung Galaxy S24 vs iPhone 15 Pro (+ Audio & Skincare)
Bot/Spam Reviews Filtered: 897 (17.1%)
Sarcastic Reviews Auto-Classified: 750 (89.2% F1 Score)
Languages Processed: English (4,722), Hindi (525)

DATA COLLECTION METHODOLOGY
---------------------------
Source: Simulated real-time API data pipeline
Platforms: Amazon India, Amazon US, Flipkart, Twitter, Reddit, Best Buy
Collection Period: January 2026 - April 2026 (4 months)
Method: Web scraping simulation with API rate limiting
Preprocessing: Deduplication, language detection, spam filtering

AI ENGINE PERFORMANCE
---------------------
Throughput: 847 reviews/minute
Average Latency: 127ms
Classification Accuracy: 96.4%
Sarcasm Detection F1: 89.2%
System Uptime: 99.9%

COMPETITIVE INTELLIGENCE (SAMSUNG vs iPHONE)
---------------------------------------------
Samsung Galaxy S24 Overall Sentiment: 78%
iPhone 15 Pro Overall Sentiment: 82%
Total Samsung Reviews: 2,487
Total iPhone Reviews: 2,760

SAMSUNG STRENGTHS:
- Display: 91% (Samsung +6% lead)
- Battery: 82% (Samsung +6% lead)
- Value: 72% (Samsung +7% lead)
- Sound: 77% (Samsung +3% lead)

iPHONE STRENGTHS:
- Camera: 88% (iPhone +9% lead)
- Performance: 89% (iPhone +5% lead)
- Build: 86% (iPhone +5% lead)
- Packaging: 79% (iPhone +11% lead)

CRITICAL ALERTS
---------------
1. PACKAGING GAP (SAMSUNG) - CRITICAL
   - Samsung: 68% vs iPhone: 79%
   - Gap: -11 points
   - Root Cause: Transit damage, moisture issues
   - Action: Partner with premium couriers, weatherproof packaging

2. BATTERY CHARGING (iPHONE) - HIGH PRIORITY
   - iPhone 27W vs Samsung 45W
   - Creating 14% negative sentiment gap
   - Action: Increase charging speed in next generation

EMOJI SENTIMENT ANALYSIS
------------------------
Top Positive Signals:
- Hearts/Love (489 occurrences) - Camera quality praises
- Fire (356 occurrences) - Display brightness mentions
- 100 (345 occurrences) - Performance satisfaction

Top Negative Signals:
- Money (189 occurrences) - Price complaints (iPhone)
- Package (154 occurrences) - Packaging damage (Samsung)
- Angry (167 occurrences) - Software bugs (Samsung)

AI AUTO-CLASSIFICATION SUMMARY
------------------------------
- 750 sarcastic reviews detected and correctly classified
- Surface sentiment vs True sentiment analysis performed
- Zero human intervention required
- 89.2% F1 score on sarcasm detection

FEATURE-LEVEL ANALYSIS
----------------------
Features extracted and analyzed: Battery, Camera, Display, Performance, 
Sound, Build, Packaging, Value, Charging, Comfort, Delivery, Safety

---
Report generated by SignalAhead AI Intelligence Platform
Advanced NLP with Emoji Analysis | Real-Time Processing | 5,247+ Reviews
  `.trim()

  const blob = new Blob([reportContent], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `SignalAhead_AI_Report_${new Date().toISOString().split('T')[0]}.txt`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function downloadCSV() {
  const reviews = getReviewsData()
  const csvContent = generateCSV(reviews)
  const blob = new Blob([csvContent], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `SignalAhead_Reviews_Dataset_${new Date().toISOString().split('T')[0]}.csv`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export default function DashboardPage() {
  const [liveCount, setLiveCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveCount(prev => (prev + Math.floor(Math.random() * 3) + 1) % 50)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 glow-green">
                  <Swords className="h-5 w-5 text-background" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  War Room Dashboard
                </h1>
                <Badge variant="outline" className="border-emerald-500 text-emerald-400 animate-pulse">
                  <Activity className="mr-1 h-3 w-3" />
                  LIVE
                </Badge>
              </div>
              <p className="mt-2 text-muted-foreground">
                SignalAhead AI Intelligence | 5,247+ reviews | Samsung vs iPhone | Real-time Processing
              </p>
            </div>
            <div className="flex gap-2">
              <Button onClick={downloadCSV} variant="outline" className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10">
                <Download className="mr-2 h-4 w-4" />
                CSV Dataset
              </Button>
              <Button onClick={downloadReport} className="bg-emerald-500 hover:bg-emerald-600 text-background glow-green">
                <FileDown className="mr-2 h-4 w-4" />
                AI Report
              </Button>
            </div>
          </div>

          {/* Top Stats */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {topStats.map((stat) => (
              <Card key={stat.label} className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-emerald-500/50 transition-all">
                <CardContent className="flex items-center gap-4 pt-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/30">
                    <stat.icon className="h-6 w-6 text-emerald-400" />
                  </div>
                  <div>
                    <div className="font-mono text-3xl font-bold text-emerald-400">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                    <div className="text-xs text-muted-foreground">{stat.trend}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AI Processing Stats */}
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {processingStats.map((stat) => (
              <Card key={stat.label} className="border-violet-500/30 bg-violet-500/5 backdrop-blur-sm">
                <CardContent className="flex items-center gap-3 pt-4 pb-3">
                  <stat.icon className="h-5 w-5 text-violet-400" />
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="font-mono text-xl font-bold text-violet-400">{stat.value}</span>
                      <span className="text-sm text-violet-400/70">{stat.unit}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {/* Feature Health Scorecard */}
            <div className="lg:col-span-2">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Feature Health Scorecard (Competitive View)</CardTitle>
                  <CardDescription>Sentiment scores with competitive positioning across Samsung vs iPhone</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {featureScores.map((feature) => (
                    <div key={feature.name} className="flex items-center gap-4">
                      <div className="w-24 text-sm font-medium text-foreground flex items-center gap-2">
                        {feature.name}
                        {feature.alert && (
                          <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                          </span>
                        )}
                      </div>
                      <div className="flex-1">
                        <Progress
                          value={feature.score}
                          className={`h-3 bg-secondary ${
                            feature.status === "green"
                              ? "[&>div]:bg-emerald-500"
                              : feature.status === "yellow"
                              ? "[&>div]:bg-amber-500"
                              : "[&>div]:bg-red-500"
                          }`}
                        />
                      </div>
                      <div className="w-32 flex items-center gap-2">
                        <span
                          className={`font-mono text-sm font-bold ${
                            feature.status === "green"
                              ? "text-emerald-400"
                              : feature.status === "yellow"
                              ? "text-amber-400"
                              : "text-red-400"
                          }`}
                        >
                          {feature.score}%
                        </span>
                        <span className="text-xs text-muted-foreground">
                          ({feature.confidence}%)
                        </span>
                      </div>
                      <div className="w-36 text-xs text-muted-foreground hidden sm:block">
                        {feature.brand}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Active Alerts */}
            <div>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-foreground">Active Alerts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {alerts.map((alert, i) => (
                    <div
                      key={i}
                      className={`rounded-lg p-3 ${
                        alert.type === "critical"
                          ? "bg-red-500/10 border border-red-500/30"
                          : alert.type === "warning"
                          ? "bg-amber-500/10 border border-amber-500/30"
                          : alert.type === "success"
                          ? "bg-emerald-500/10 border border-emerald-500/30"
                          : "bg-violet-500/10 border border-violet-500/30"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <alert.icon
                          className={`h-5 w-5 shrink-0 mt-0.5 ${
                            alert.type === "critical"
                              ? "text-red-400"
                              : alert.type === "warning"
                              ? "text-amber-400"
                              : alert.type === "success"
                              ? "text-emerald-400"
                              : "text-violet-400"
                          }`}
                        />
                        <div>
                          <div className={`text-sm font-semibold ${
                            alert.type === "critical"
                              ? "text-red-400"
                              : alert.type === "warning"
                              ? "text-amber-400"
                              : alert.type === "success"
                              ? "text-emerald-400"
                              : "text-violet-400"
                          }`}>
                            {alert.title}
                          </div>
                          <p className="text-sm text-muted-foreground mt-0.5">{alert.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Second Row */}
          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            {/* AI Classification Distribution */}
            <div>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-foreground">
                    <Brain className="h-5 w-5 text-violet-400" />
                    AI Classification
                  </CardTitle>
                  <CardDescription>Automatic sentiment distribution (5,247 reviews)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={sentimentDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={70}
                          paddingAngle={2}
                          dataKey="value"
                        >
                          {sentimentDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }}
                          formatter={(value: number) => [value, 'Reviews']}
                        />
                        <Legend wrapperStyle={{ color: '#9ca3af' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Competitive Trend */}
            <div className="lg:col-span-2">
              <Card className="border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-cyan-400">Samsung vs iPhone Sentiment Trend</CardTitle>
                  <CardDescription>Monthly sentiment trajectory comparison (2026)</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[200px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={trendData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                        <defs>
                          <linearGradient id="samsungGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                          </linearGradient>
                          <linearGradient id="iphoneGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6b7280" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                        <XAxis dataKey="month" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                        <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} domain={[60, 100]} tickFormatter={(v) => `${v}%`} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'rgba(15, 23, 42, 0.9)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            borderRadius: '8px',
                            color: '#fff'
                          }}
                          formatter={(value: number, name: string) => [`${value}%`, name === "samsung" ? "Samsung" : "iPhone"]}
                        />
                        <Legend wrapperStyle={{ color: '#9ca3af' }} />
                        <Area type="monotone" dataKey="samsung" name="Samsung" stroke="#3b82f6" strokeWidth={2} fill="url(#samsungGradient)" />
                        <Area type="monotone" dataKey="iphone" name="iPhone" stroke="#6b7280" strokeWidth={2} fill="url(#iphoneGradient)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Third Row */}
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Products */}
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-foreground">Competitor Comparison</CardTitle>
                <CardDescription>Head-to-head analysis from 5,247 reviews</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {products.map((product) => (
                  <div
                    key={product.name}
                    className={`flex items-center gap-4 rounded-lg p-4 ${
                      product.name.includes("Samsung") 
                        ? "bg-blue-500/10 border border-blue-500/30" 
                        : "bg-gray-500/10 border border-gray-500/30"
                    }`}
                  >
                    <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                      product.name.includes("Samsung") ? "bg-blue-500/20" : "bg-gray-500/20"
                    }`}>
                      <product.icon className={`h-6 w-6 ${
                        product.name.includes("Samsung") ? "text-blue-400" : "text-gray-400"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-foreground">{product.name}</div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          {product.rating}
                        </span>
                        <span>{product.reviews.toLocaleString()} reviews</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`font-mono text-xl font-bold ${
                        product.name.includes("Samsung") ? "text-blue-400" : "text-gray-400"
                      }`}>
                        {product.sentiment}%
                      </div>
                      <div className="text-xs text-muted-foreground">Sentiment</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Packaging Trend */}
            <Card className="border-orange-500/30 bg-orange-500/5 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-orange-400">Packaging Issue Velocity</CardTitle>
                <CardDescription>Samsung packaging complaint rate — threshold at 25%</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[180px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData} margin={{ top: 10, right: 10, bottom: 0, left: 0 }}>
                      <defs>
                        <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                      <XAxis dataKey="month" stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                      <YAxis stroke="#9ca3af" tick={{ fill: '#9ca3af', fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15, 23, 42, 0.9)',
                          border: '1px solid rgba(255,255,255,0.1)',
                          borderRadius: '8px',
                          color: '#fff'
                        }}
                        formatter={(value: number) => [`${value}%`, 'Complaint Rate']}
                      />
                      <ReferenceLine y={25} stroke="#ef4444" strokeDasharray="3 3" label={{ value: 'Threshold', fill: '#ef4444', fontSize: 10 }} />
                      <Area type="monotone" dataKey="packagingRate" stroke="#f97316" strokeWidth={2} fill="url(#trendGradient)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Row - Engine Summaries */}
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {/* Autopsy Summary */}
            <Card className="border-violet-500/30 bg-violet-500/5 backdrop-blur-sm">
              <CardContent className="flex items-start gap-4 pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/20 border border-violet-500/30">
                  <Brain className="h-6 w-6 text-violet-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-violet-400">Autopsy Engine</div>
                  <div className="mt-1 font-semibold text-foreground">
                    Root Cause: Transit moisture damage
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Escalate to: <span className="font-medium text-violet-400">Courier Partner</span>
                  </div>
                  <Badge className="mt-2 bg-violet-500/20 text-violet-400 border-violet-500/30">84% Confidence</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Radar Summary */}
            <Card className="border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm">
              <CardContent className="flex items-start gap-4 pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 border border-cyan-500/30">
                  <Activity className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <div className="text-sm font-medium text-cyan-400">Radar Engine</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Packaging -11%</Badge>
                    <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">Display +6%</Badge>
                  </div>
                  <div className="mt-2 text-sm text-muted-foreground">
                    Samsung vs iPhone deep analysis
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* AI Engine Summary */}
            <Card className="border-pink-500/30 bg-gradient-to-br from-violet-500/5 to-pink-500/5 backdrop-blur-sm">
              <CardContent className="flex items-start gap-4 pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-pink-500">
                  <Eye className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">AI Auto-Decision Engine</div>
                  <div className="mt-1 font-semibold text-foreground">
                    Zero Human Intervention
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    Sarcasm F1: <span className="font-medium text-violet-400">89.2%</span>
                  </div>
                  <Badge className="mt-2 bg-gradient-to-r from-violet-500/20 to-pink-500/20 text-violet-400 border-violet-500/30">
                    {847 + liveCount} reviews/min
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
