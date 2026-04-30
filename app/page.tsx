"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowRight, Zap, Microscope, Radar, Languages, Sparkles, Bot, Shield, BarChart3, Brain, Search, Target, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { LineChart, Line, ResponsiveContainer } from "recharts"

// Segmented control options
const segmentedOptions = [
  { id: "predict", label: "Predict", icon: Zap, description: "Forecast sentiment spikes" },
  { id: "explain", label: "Explain", icon: Search, description: "Root cause analysis" },
  { id: "outmaneuver", label: "Outmaneuver", icon: Target, description: "Beat competitors" },
]

// Engine data for bento grid
const engines = [
  {
    name: "Velocity Engine",
    description: "Predicts complaint spikes before they peak. Get alerts before issues go viral.",
    icon: Zap,
    href: "/velocity",
    sparklineData: [
      { v: 20 }, { v: 25 }, { v: 22 }, { v: 28 }, { v: 35 }, { v: 42 }, { v: 38 }, { v: 45 }
    ],
    metric: "Active",
    metricLabel: "Monitoring",
    size: "normal",
  },
  {
    name: "Autopsy Engine",
    description: "Explains probable root causes with clustering and co-occurrence analysis.",
    icon: Microscope,
    href: "/autopsy",
    size: "normal",
  },
  {
    name: "Radar Engine",
    description: "Feature-by-feature comparison with actionable recommendations.",
    icon: Radar,
    href: "/radar",
    sparklineData: [
      { v: 78 }, { v: 80 }, { v: 79 }, { v: 82 }, { v: 81 }, { v: 83 }, { v: 82 }, { v: 84 }
    ],
    metric: "12",
    metricLabel: "Recommendations",
    size: "normal",
  },
  {
    name: "AI Auto-Decision",
    description: "Zero human intervention. Sarcasm detection, multilingual NLP, and bot filtering.",
    icon: Brain,
    href: "/review-queue",
    size: "normal",
  },
]

// NLP pipeline features for bento grid
const pipelineFeatures = [
  {
    icon: Languages,
    title: "Multilingual NLP",
    description: "Process English and Hindi reviews with automatic detection",
  },
  {
    icon: Sparkles,
    title: "Sarcasm Detection",
    description: "AI identifies sarcasm and determines true sentiment",
  },
  {
    icon: Bot,
    title: "Bot Filtering",
    description: "Detect and filter fake reviews using pattern analysis",
  },
  {
    icon: BarChart3,
    title: "Confidence Scoring",
    description: "Every prediction includes a transparency score",
  },
  {
    icon: Shield,
    title: "Feature Extraction",
    description: "Extract sentiment for specific product features",
  },
  {
    icon: TrendingUp,
    title: "Trend Analysis",
    description: "Track sentiment changes over time periods",
  },
]

// Animation hook for fade-in-up effect
function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true)
        observer.disconnect()
      }
    }, { threshold: 0.1, ...options })

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, isInView }
}

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isInView } = useInView()
  
  return (
    <div 
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{ 
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  )
}

export default function HomePage() {
  const [activeSegment, setActiveSegment] = useState("predict")
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div 
              className={`text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              {/* Main Title */}
              <h1 className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl md:text-7xl">
                Signal<span className="text-teal-600">Ahead</span>
              </h1>
              
              <p className="mx-auto mt-6 max-w-2xl text-xl text-slate-500 leading-relaxed">
                Customer Review Intelligence Platform
              </p>
              
              {/* Segmented Control */}
              <div className="mt-10 flex justify-center">
                <div className="inline-flex rounded-full bg-slate-100/50 p-1.5 border border-slate-200">
                  {segmentedOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setActiveSegment(option.id)}
                      className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all ${
                        activeSegment === option.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <option.icon className="h-4 w-4" />
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              
              <p className="mx-auto mt-6 max-w-3xl text-base text-slate-500 leading-relaxed">
                {segmentedOptions.find(o => o.id === activeSegment)?.description}. 
                {" Don't just read reviews — know what's about to break and whether it's your problem or your competitor's."}
              </p>

              {/* CTA Buttons */}
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-base font-medium rounded-lg">
                  <Link href="/dashboard">
                    Open Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="px-8 py-6 text-base font-medium rounded-lg border-slate-200 text-teal-600 hover:bg-slate-50">
                  <Link href="/review-queue">
                    <Brain className="mr-2 h-4 w-4" />
                    View AI Engine
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Engines Bento Grid */}
        <section className="py-20 bg-slate-50/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Intelligence Engines
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-500 text-lg">
                  Four specialized engines transforming raw reviews into strategic insights
                </p>
              </div>
            </AnimatedSection>

            {/* Bento Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {engines.map((engine, index) => (
                <AnimatedSection key={engine.name} delay={index * 100}>
                  <Link href={engine.href}>
                    <Card className="h-full bg-white border border-slate-200 hover:shadow-lg hover:border-teal-200 transition-all duration-300 cursor-pointer group">
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 border border-teal-100">
                            <engine.icon className="h-5 w-5 text-teal-600" />
                          </div>
                          {engine.metric && (
                            <div className="text-right">
                              <div className="text-lg font-semibold text-slate-900">{engine.metric}</div>
                              <div className="text-xs text-slate-500">{engine.metricLabel}</div>
                            </div>
                          )}
                        </div>
                        <CardTitle className="mt-4 text-lg font-semibold text-slate-900">
                          {engine.name}
                        </CardTitle>
                        <CardDescription className="text-slate-500 text-sm leading-relaxed">
                          {engine.description}
                        </CardDescription>
                      </CardHeader>
                      {engine.sparklineData && (
                        <CardContent className="pt-0">
                          <div className="h-12 w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <LineChart data={engine.sparklineData}>
                                <Line 
                                  type="monotone" 
                                  dataKey="v" 
                                  stroke="#0d9488" 
                                  strokeWidth={2}
                                  dot={false}
                                />
                              </LineChart>
                            </ResponsiveContainer>
                          </div>
                        </CardContent>
                      )}
                      <CardContent className={engine.sparklineData ? "pt-2" : "pt-0"}>
                        <div className="flex items-center text-sm font-medium text-teal-600 group-hover:text-teal-700">
                          Explore
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* NLP Features Bento Grid */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <div className="text-center mb-16">
                <Badge className="mb-4 bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100">
                  Advanced Technology
                </Badge>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Intelligent Processing
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-slate-500 text-lg">
                  Every review goes through a sophisticated analysis pipeline
                </p>
              </div>
            </AnimatedSection>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pipelineFeatures.map((feature, index) => (
                <AnimatedSection key={feature.title} delay={index * 80}>
                  <Card className="bg-white border border-slate-200 hover:shadow-md hover:border-teal-200 transition-all duration-300">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 border border-teal-100">
                          <feature.icon className="h-5 w-5 text-teal-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-slate-900">{feature.title}</h3>
                          <p className="mt-1 text-sm text-slate-500 leading-relaxed">{feature.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-slate-50/50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <AnimatedSection>
              <Card className="bg-white border border-slate-200 overflow-hidden">
                <CardContent className="p-8 sm:p-12">
                  <div className="flex flex-col items-center text-center sm:flex-row sm:text-left sm:justify-between gap-8">
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Ready to get started?
                      </h2>
                      <p className="mt-3 text-slate-500 max-w-xl">
                        Explore the dashboard and see how SignalAhead transforms customer reviews into actionable intelligence.
                      </p>
                    </div>
                    <Button asChild size="lg" className="bg-teal-600 hover:bg-teal-700 text-white px-8 shrink-0">
                      <Link href="/dashboard">
                        <BarChart3 className="mr-2 h-5 w-5" />
                        Open Dashboard
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
