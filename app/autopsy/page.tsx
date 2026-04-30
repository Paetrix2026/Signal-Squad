"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Microscope, Calendar, MessageSquare, User, CheckCircle, Languages, Sparkles, Smartphone, Headphones, ChevronDown, ChevronUp, Star } from "lucide-react"

const productData = {
  smartphone: {
    name: "Smartphone",
    icon: Smartphone,
    feature: "Packaging",
    dateCluster: "Jan 14 - Apr 9, 2026",
    complaintCount: 26,
    confidence: 84,
    coOccurringTerms: ["courier", "rain", "crushed", "seal", "wet", "dented", "outside", "taped"],
    probableCause: "Transit moisture damage during last-mile courier handling. Not a manufacturing or QC defect.",
    escalateTo: "Courier Partner - NOT QC Team",
    action: "Review courier SLA, add weatherproof outer packaging, file damage claim with logistics partner.",
    sampleComplaints: [
      { date: "Feb 14, 2026", text: "outer packaging torn, courier bag ripped", lang: "EN", confidence: 92 },
      { date: "Mar 2, 2026", text: "fragile sticker but box still crushed", lang: "EN", confidence: 88 },
      { date: "Mar 28, 2026", text: "opened seal + dented box", lang: "EN", confidence: 95 },
    ],
    // Full complaint list for expandable view
    fullComplaints: [
      { date: "Jan 14, 2026", text: "Box arrived completely soaked", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Jan 18, 2026", text: "Packaging was damaged, phone case scratched", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Jan 22, 2026", text: "Courier left package in rain", rating: 1, lang: "EN", sentiment: "Negative" },
      { date: "Jan 28, 2026", text: "Box crushed, screen protector cracked", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 3, 2026", text: "Seal was broken when received", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 8, 2026", text: "Dented box, worried about internal damage", rating: 3, lang: "EN", sentiment: "Mixed" },
      { date: "Feb 14, 2026", text: "outer packaging torn, courier bag ripped", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 19, 2026", text: "Water stains on box exterior", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 24, 2026", text: "Box taped multiple times, suspicious", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 2, 2026", text: "fragile sticker but box still crushed", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 7, 2026", text: "Packaging bhot kharab thi", rating: 2, lang: "HI", sentiment: "Negative" },
      { date: "Mar 12, 2026", text: "Box corner completely smashed", rating: 1, lang: "EN", sentiment: "Negative" },
      { date: "Mar 17, 2026", text: "Received wet package during monsoon", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 22, 2026", text: "Courier mishandled, visible damage", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 28, 2026", text: "opened seal + dented box", rating: 1, lang: "EN", sentiment: "Negative" },
      { date: "Apr 2, 2026", text: "Product good but packaging terrible", rating: 3, lang: "EN", sentiment: "Mixed" },
      { date: "Apr 5, 2026", text: "Box bheeg gayi thi delivery mein", rating: 2, lang: "HI", sentiment: "Negative" },
      { date: "Apr 9, 2026", text: "Outer carton destroyed", rating: 2, lang: "EN", sentiment: "Negative" },
    ],
    multilingualExamples: [
      { original: "Product bahut acha hai lekin packaging kharab thi", translated: "Product is very good but packaging was bad", lang: "HI", sentiment: "Mixed" },
      { original: "Delivery mein box damage ho gaya", translated: "Box got damaged in delivery", lang: "HI", sentiment: "Negative" },
    ],
    sarcasmCount: 3,
  },
  headphones: {
    name: "Headphones",
    icon: Headphones,
    feature: "Build Quality",
    dateCluster: "Feb 1 - Apr 15, 2026",
    complaintCount: 14,
    confidence: 79,
    coOccurringTerms: ["plastic", "cheap", "crack", "hinge", "flimsy", "break", "month", "fragile"],
    probableCause: "Substandard plastic material in hinge mechanism causing premature failure after 3-4 months of use.",
    escalateTo: "Manufacturing QC Team - Material Sourcing",
    action: "Audit hinge supplier, test alternative ABS plastic grades, extend warranty for affected batch.",
    sampleComplaints: [
      { date: "Feb 20, 2026", text: "headband cracked after 2 months", lang: "EN", confidence: 91 },
      { date: "Mar 8, 2026", text: "plastic feels cheap, already cracking", lang: "EN", confidence: 85 },
      { date: "Apr 1, 2026", text: "hinge broke, very disappointed", lang: "EN", confidence: 93 },
    ],
    fullComplaints: [
      { date: "Feb 1, 2026", text: "Headband started cracking after 6 weeks", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 10, 2026", text: "Plastic quality is very poor", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 20, 2026", text: "headband cracked after 2 months", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Feb 28, 2026", text: "Hinge mechanism feels fragile", rating: 3, lang: "EN", sentiment: "Mixed" },
      { date: "Mar 8, 2026", text: "plastic feels cheap, already cracking", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 15, 2026", text: "Build quality disappointing for price", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 22, 2026", text: "Plastic toot gaya 3 mahine mein", rating: 1, lang: "HI", sentiment: "Negative" },
      { date: "Apr 1, 2026", text: "hinge broke, very disappointed", rating: 1, lang: "EN", sentiment: "Negative" },
      { date: "Apr 8, 2026", text: "Flimsy construction, not worth it", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Apr 15, 2026", text: "Broke within warranty period", rating: 2, lang: "EN", sentiment: "Negative" },
    ],
    multilingualExamples: [
      { original: "Ek mahine mein toot gaya", translated: "Broke in one month", lang: "HI", sentiment: "Negative" },
    ],
    sarcasmCount: 2,
  },
  facecream: {
    name: "Face Cream",
    icon: Sparkles,
    feature: "Expiry & Freshness",
    dateCluster: "Mar 1 - Apr 10, 2026",
    complaintCount: 8,
    confidence: 72,
    coOccurringTerms: ["expiry", "old", "smell", "changed", "color", "batch", "warehouse", "date"],
    probableCause: "Old inventory rotation issue. Some units shipped close to expiry date with changed consistency.",
    escalateTo: "Warehouse Operations - Inventory Management",
    action: "Implement FIFO strictly, add expiry alerts for stock older than 6 months, recall affected batch.",
    sampleComplaints: [
      { date: "Mar 5, 2026", text: "received product expiring in 2 months", lang: "EN", confidence: 88 },
      { date: "Mar 22, 2026", text: "cream smells different, color changed", lang: "EN", confidence: 82 },
      { date: "Apr 8, 2026", text: "too close to expiry date", lang: "EN", confidence: 90 },
    ],
    fullComplaints: [
      { date: "Mar 1, 2026", text: "Product expiring next month", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 5, 2026", text: "received product expiring in 2 months", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 12, 2026", text: "Cream color looks different than before", rating: 3, lang: "EN", sentiment: "Mixed" },
      { date: "Mar 18, 2026", text: "Purana stock bhej diya", rating: 1, lang: "HI", sentiment: "Negative" },
      { date: "Mar 22, 2026", text: "cream smells different, color changed", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Mar 28, 2026", text: "Short expiry, warehouse issue", rating: 2, lang: "EN", sentiment: "Negative" },
      { date: "Apr 3, 2026", text: "Consistency seems off", rating: 3, lang: "EN", sentiment: "Mixed" },
      { date: "Apr 8, 2026", text: "too close to expiry date", rating: 2, lang: "EN", sentiment: "Negative" },
    ],
    multilingualExamples: [
      { original: "Purana stock bhej diya", translated: "Sent old stock", lang: "HI", sentiment: "Negative" },
    ],
    sarcasmCount: 1,
  },
}

type ProductKey = keyof typeof productData

export default function AutopsyPage() {
  const [activeProduct, setActiveProduct] = useState<ProductKey>("smartphone")
  const [showComplaintList, setShowComplaintList] = useState(false)
  const product = productData[activeProduct]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div>
            <Badge className="bg-teal-50 text-teal-700 hover:bg-teal-100 border-teal-200 text-sm px-3 py-1">
              <Microscope className="mr-2 h-4 w-4" />
              AUTOPSY ENGINE
            </Badge>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              Explains the <span className="text-teal-600">Probable Root Cause</span>
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-500 leading-relaxed">
              {"Doesn't just say complaints rose. Tells you why - and exactly who to call."}
            </p>
          </div>

          {/* Product Tabs */}
          <Tabs value={activeProduct} onValueChange={(v) => { setActiveProduct(v as ProductKey); setShowComplaintList(false); }} className="mt-8">
            <TabsList className="grid w-full grid-cols-3">
              {Object.entries(productData).map(([key, p]) => (
                <TabsTrigger key={key} value={key} className="flex items-center gap-2">
                  <p.icon className="h-4 w-4" />
                  {p.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {Object.entries(productData).map(([key, p]) => (
              <TabsContent key={key} value={key} className="mt-6">
                {/* Root Cause Card */}
                <Card className="border border-slate-200 bg-white shadow-sm">
                  <CardHeader>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <CardTitle className="text-xl text-teal-700">
                        ROOT CAUSE - {p.feature.toUpperCase()} / {p.name.toUpperCase()}
                      </CardTitle>
                      <Badge className="bg-teal-50 text-teal-700 border-teal-200">
                        {p.confidence}% Confidence
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Meta Info */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 border border-slate-200">
                        <Calendar className="h-5 w-5 text-teal-600" />
                        <div>
                          <div className="text-sm text-slate-500">Date Cluster</div>
                          <div className="font-semibold text-slate-900">{p.dateCluster}</div>
                        </div>
                      </div>
                      {/* Interactive Complaint Count */}
                      <button
                        onClick={() => setShowComplaintList(!showComplaintList)}
                        className="flex items-center gap-3 rounded-lg bg-slate-50 p-4 border border-slate-200 text-left transition-all hover:bg-teal-50 hover:border-teal-300 cursor-pointer group"
                      >
                        <MessageSquare className="h-5 w-5 text-teal-600" />
                        <div className="flex-1">
                          <div className="text-sm text-slate-500">Complaint Count</div>
                          <div className="font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                            {p.complaintCount} reviews
                          </div>
                        </div>
                        <div className="text-teal-600">
                          {showComplaintList ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                        </div>
                      </button>
                    </div>

                    {/* Expandable Complaint List */}
                    {showComplaintList && (
                      <div className="rounded-lg border border-teal-200 bg-teal-50/30 p-4 space-y-3 animate-in slide-in-from-top-2 duration-300">
                        <h4 className="font-semibold text-teal-800 flex items-center gap-2">
                          <MessageSquare className="h-4 w-4" />
                          Full Complaint List ({p.fullComplaints.length} reviews)
                        </h4>
                        <div className="max-h-[400px] overflow-y-auto space-y-2">
                          {p.fullComplaints.map((complaint, idx) => (
                            <div key={idx} className="flex items-start gap-3 rounded-lg bg-white p-3 border border-slate-200">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs font-medium text-slate-500">{complaint.date}</span>
                                  <Badge variant="outline" className="text-xs border-slate-300">{complaint.lang}</Badge>
                                  <Badge 
                                    className={`text-xs ${
                                      complaint.sentiment === "Negative" 
                                        ? "bg-red-50 text-red-700 border-red-200" 
                                        : "bg-amber-50 text-amber-700 border-amber-200"
                                    }`}
                                  >
                                    {complaint.sentiment}
                                  </Badge>
                                  <div className="flex items-center gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                      <Star 
                                        key={i} 
                                        className={`h-3 w-3 ${i < complaint.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} 
                                      />
                                    ))}
                                  </div>
                                </div>
                                <p className="mt-1 text-sm text-slate-700">&quot;{complaint.text}&quot;</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Co-occurring Terms */}
                    <div>
                      <h4 className="mb-3 text-sm font-medium text-slate-500">Co-occurring Terms</h4>
                      <div className="flex flex-wrap gap-2">
                        {p.coOccurringTerms.map((term) => (
                          <Badge key={term} className="bg-slate-100 text-slate-700 border-slate-200 font-mono">
                            {term}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* Probable Cause */}
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                      <h4 className="mb-2 font-semibold text-slate-900">Probable Cause</h4>
                      <p className="text-slate-700">{p.probableCause}</p>
                    </div>

                    {/* Escalate To */}
                    <div className="flex items-center gap-4 rounded-lg border-2 border-teal-200 bg-teal-50 p-4">
                      <User className="h-8 w-8 text-teal-700" />
                      <div>
                        <div className="text-sm text-teal-600">Escalate To</div>
                        <div className="text-xl font-bold text-teal-800">{p.escalateTo}</div>
                      </div>
                    </div>

                    {/* Action */}
                    <div className="rounded-lg bg-green-50 border border-green-200 p-4">
                      <h4 className="mb-2 flex items-center gap-2 font-semibold text-slate-900">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Recommended Action
                      </h4>
                      <p className="text-slate-700">{p.action}</p>
                    </div>
                  </CardContent>
                </Card>

                {/* Sample Complaints */}
                <div className="mt-8">
                  <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900">
                    Sample Complaints with Confidence Scores
                  </h2>
                  <div className="grid gap-4 sm:grid-cols-3">
                    {p.sampleComplaints.map((complaint, i) => (
                      <Card key={i} className="border-slate-200 bg-white">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-medium text-teal-600">{complaint.date}</span>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className="text-xs border-slate-300">{complaint.lang}</Badge>
                              <Badge className="bg-green-50 text-green-700 border-green-200 text-xs">
                                {complaint.confidence}%
                              </Badge>
                            </div>
                          </div>
                          <p className="italic text-slate-600">&quot;{complaint.text}&quot;</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

                {/* Multilingual Support */}
                <Card className="mt-8 border-slate-200 bg-white">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-900">
                      <Languages className="h-5 w-5 text-teal-600" />
                      Multilingual Review Processing
                    </CardTitle>
                    <CardDescription>Hindi reviews automatically detected and translated</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {p.multilingualExamples.map((example, i) => (
                      <div key={i} className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-teal-50 text-teal-700 border-teal-200">{example.lang}</Badge>
                          <Badge variant={example.sentiment === "Negative" ? "destructive" : "secondary"} className="text-xs">
                            {example.sentiment}
                          </Badge>
                        </div>
                        <p className="text-sm text-slate-600 italic">&quot;{example.original}&quot;</p>
                        <p className="text-sm text-slate-900 mt-1">&rarr; {example.translated}</p>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Sarcasm Detection */}
                <Card className="mt-6 border-amber-200 bg-amber-50">
                  <CardContent className="flex items-start gap-4 pt-6">
                    <Sparkles className="h-6 w-6 shrink-0 text-amber-600" />
                    <div>
                      <h3 className="font-semibold text-amber-800">Sarcasm Detection Active</h3>
                      <p className="mt-1 text-amber-700">
                        {p.sarcasmCount} sarcastic reviews detected for {p.name} and auto-classified by our AI Engine.
                        True sentiment determined with 89.2% F1 score accuracy.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
