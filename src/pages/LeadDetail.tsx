import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  ArrowLeft,
  Mail,
  Phone,
  Loader2,
  Copy,
  Download,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building,
  DollarSign,
  TrendingUp,
  Calendar,
  Users,
  Sparkles
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { callAIAgent } from '@/utils/aiAgent'

// TypeScript interfaces from ACTUAL test response files
interface FinancialSignals {
  funding_stage: string
  estimated_revenue: string
  growth_indicators: string[]
}

interface CompanyIntelResult {
  company_overview: string
  employee_count: string
  industry: string
  technographic_stack: string[]
  financial_signals: FinancialSignals
  data_sources: string[]
}

interface ContactVerificationResult {
  email_status: string
  email_address: string
  phone_status: string
  phone_number: string
  job_title: string
  job_title_verified: boolean
  linkedin_url: string
  linkedin_verified: boolean
  verification_issues: string[]
  data_gaps: string[]
  confidence_score: number | string
}

interface NewsItem {
  headline: string
  date: string
  source: string
  relevance: string
}

interface FundingAnnouncement {
  type: string
  amount: string
  date: string
  investors: string[]
}

interface LeadershipChange {
  role: string
  name: string
  change_type: string
  date: string
}

interface BuyerIntentSignal {
  signal_type: string
  description: string
  relevance_score: number
}

interface NewsTriggerResult {
  recent_news: NewsItem[]
  funding_announcements: FundingAnnouncement[]
  leadership_changes: LeadershipChange[]
  buyer_intent_signals: BuyerIntentSignal[]
  purchase_readiness: string
  key_triggers: string[]
}

interface ICPBreakdown {
  company_size_fit: number
  industry_fit: number
  tech_stack_fit: number
  budget_fit: number
  intent_signals_strength: number
}

interface ProductFitResult {
  icp_score: number
  icp_breakdown: ICPBreakdown
  lead_score: number
  fit_assessment: string
  win_probability: number
  similar_won_deals: number
  discovery_questions: string[]
  priority_level: string
  recommended_next_steps: string[]
}

interface SubAgentResponse {
  status: string
  result: any
  metadata: {
    agent_name: string
    timestamp: string
  }
}

interface DiscoveryBriefResult {
  executive_summary: string
  lead_priority: string
  overall_score: number
  top_insights: string[]
  action_items: string[]
  company_intel: SubAgentResponse
  contact_verification: SubAgentResponse
  news_triggers: SubAgentResponse
  product_fit: SubAgentResponse
  discovery_brief_url: string
}

// Sample lead data
const SAMPLE_LEADS = [
  {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah.chen@acmecorp.com',
    company: 'Acme Corp',
    title: 'VP of Engineering',
    submissionDate: '2026-01-14',
    leadScore: 87,
    status: 'new',
    employees: 150,
    fundingStage: 'Series B',
    formData: 'Requested demo of sales automation tools'
  }
]

// Agent ID
const LEAD_DISCOVERY_MANAGER_ID = '6968b21155d255804bb17e30'

// Inline components
function ScoreBadge({ score }: { score: number }) {
  const colorClass = score >= 80 ? 'bg-green-600' : score >= 60 ? 'bg-yellow-600' : 'bg-red-600'
  return (
    <Badge className={cn(colorClass, 'text-white font-semibold text-lg px-3 py-1')}>
      {score}
    </Badge>
  )
}

function PriorityBadge({ priority }: { priority: string }) {
  const colors = {
    hot: 'bg-red-600',
    warm: 'bg-orange-600',
    cold: 'bg-blue-600'
  }
  return (
    <Badge className={cn(colors[priority as keyof typeof colors] || 'bg-gray-600', 'text-white capitalize')}>
      {priority}
    </Badge>
  )
}

function ScoreGauge({ score, label }: { score: number; label: string }) {
  const color = score >= 80 ? 'bg-green-600' : score >= 60 ? 'bg-yellow-600' : 'bg-red-600'
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-gray-700 font-medium">{label}</span>
        <span className="text-gray-900 font-semibold">{score}%</span>
      </div>
      <Progress value={score} className="h-2" />
    </div>
  )
}

export default function LeadDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [discoveryBrief, setDiscoveryBrief] = useState<DiscoveryBriefResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const lead = SAMPLE_LEADS.find(l => l.id === id) || SAMPLE_LEADS[0]

  const handleGenerateBrief = async () => {
    setLoading(true)
    setError(null)

    try {
      const message = `Generate discovery brief for lead: ${lead.name}, ${lead.email}, ${lead.title} at ${lead.company}, submitted form requesting demo of sales automation tools`

      const result = await callAIAgent(message, LEAD_DISCOVERY_MANAGER_ID)

      if (result.success && result.response.status === 'success') {
        setDiscoveryBrief(result.response.result as DiscoveryBriefResult)
      } else {
        setError(result.error || 'Failed to generate discovery brief')
      }
    } catch (err) {
      setError('Network error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleCopyBrief = () => {
    if (!discoveryBrief) return

    const briefText = `
DISCOVERY BRIEF - ${lead.name} at ${lead.company}

EXECUTIVE SUMMARY:
${discoveryBrief.executive_summary}

OVERALL SCORE: ${discoveryBrief.overall_score}
PRIORITY: ${discoveryBrief.lead_priority}

TOP INSIGHTS:
${discoveryBrief.top_insights.map((insight, i) => `${i + 1}. ${insight}`).join('\n')}

ACTION ITEMS:
${discoveryBrief.action_items.map((item, i) => `${i + 1}. ${item}`).join('\n')}

DISCOVERY QUESTIONS:
${discoveryBrief.product_fit?.result?.discovery_questions?.map((q: string, i: number) => `${i + 1}. ${q}`).join('\n') || 'N/A'}
    `.trim()

    navigator.clipboard.writeText(briefText)
  }

  const handleExportPDF = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <div className="p-8">
        {/* Header */}
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={() => navigate('/')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{lead.name}</h1>
              <p className="text-gray-600 mt-1">{lead.title} at {lead.company}</p>
            </div>
            <ScoreBadge score={lead.leadScore} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Lead Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Email</div>
                    <div className="text-gray-900 font-medium">{lead.email}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Company</div>
                    <div className="text-gray-900 font-medium">{lead.company}</div>
                    <div className="text-sm text-gray-600">{lead.employees} employees</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <DollarSign className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Funding Stage</div>
                    <div className="text-gray-900 font-medium">{lead.fundingStage}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                  <div>
                    <div className="text-sm text-gray-500">Submitted</div>
                    <div className="text-gray-900 font-medium">
                      {new Date(lead.submissionDate).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-gray-900">Form Submission</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{lead.formData}</p>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Discovery Brief */}
          <div className="lg:col-span-2 space-y-6">
            {!discoveryBrief && !loading && (
              <Card className="border-2 border-dashed border-gray-300">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Sparkles className="h-12 w-12 text-[#3b82f6] mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Generate AI-Powered Discovery Brief
                  </h3>
                  <p className="text-gray-600 mb-6 text-center max-w-md">
                    Automatically enrich this lead with company intelligence, contact verification,
                    news triggers, and product fit analysis.
                  </p>
                  <Button
                    size="lg"
                    onClick={handleGenerateBrief}
                    className="bg-[#3b82f6] hover:bg-[#2563eb]"
                  >
                    <Sparkles className="h-4 w-4 mr-2" />
                    Generate Discovery Brief
                  </Button>
                </CardContent>
              </Card>
            )}

            {loading && (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-12 w-12 text-[#3b82f6] animate-spin mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Generating Discovery Brief...
                  </h3>
                  <p className="text-gray-600 text-center max-w-md">
                    Enriching lead data with AI-powered research and analysis
                  </p>
                </CardContent>
              </Card>
            )}

            {error && (
              <Card className="border-red-200 bg-red-50">
                <CardContent className="py-6">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-red-900 mb-1">Error Generating Brief</h4>
                      <p className="text-red-700 text-sm">{error}</p>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleGenerateBrief}
                        className="mt-3"
                      >
                        Try Again
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {discoveryBrief && (
              <>
                {/* Executive Summary */}
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="text-gray-900">AE-Ready Summary</CardTitle>
                        <CardDescription>Executive overview and action items</CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleCopyBrief}
                        >
                          <Copy className="h-4 w-4 mr-2" />
                          Copy
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleExportPDF}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Export PDF
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-sm font-medium text-gray-600">Priority:</span>
                        <PriorityBadge priority={discoveryBrief.lead_priority} />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-600">Overall Score:</span>
                        <span className="text-2xl font-bold text-gray-900">{discoveryBrief.overall_score}</span>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Executive Summary</h4>
                      <p className="text-gray-700 leading-relaxed">{discoveryBrief.executive_summary}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Top Insights</h4>
                      <ul className="space-y-2">
                        {discoveryBrief.top_insights.map((insight, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-gray-700">{insight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Action Items</h4>
                      <ul className="space-y-2">
                        {discoveryBrief.action_items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <div className="h-5 w-5 rounded-full bg-[#3b82f6] text-white flex items-center justify-center text-xs font-semibold mt-0.5 flex-shrink-0">
                              {i + 1}
                            </div>
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Insights - Accordion */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-gray-900">Detailed Insights</CardTitle>
                    <CardDescription>Comprehensive analysis from all enrichment sources</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="w-full">
                      {/* Company Overview */}
                      <AccordionItem value="company">
                        <AccordionTrigger className="text-gray-900 hover:text-gray-700">
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            Company Overview
                            {discoveryBrief.company_intel?.status === 'error' && (
                              <XCircle className="h-4 w-4 text-red-600" />
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          {discoveryBrief.company_intel?.status === 'error' ? (
                            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                              <p className="text-yellow-800 text-sm">
                                Apollo API unavailable - Company data could not be enriched.
                                Using form submission data only.
                              </p>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div>
                                <div className="text-sm text-gray-500">Overview</div>
                                <div className="text-gray-900">{discoveryBrief.company_intel?.result?.company_overview || 'N/A'}</div>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <div className="text-sm text-gray-500">Industry</div>
                                  <div className="text-gray-900">{discoveryBrief.company_intel?.result?.industry || 'N/A'}</div>
                                </div>
                                <div>
                                  <div className="text-sm text-gray-500">Employees</div>
                                  <div className="text-gray-900">{discoveryBrief.company_intel?.result?.employee_count || lead.employees}</div>
                                </div>
                              </div>
                              {discoveryBrief.company_intel?.result?.technographic_stack?.length > 0 && (
                                <div>
                                  <div className="text-sm text-gray-500 mb-1">Tech Stack</div>
                                  <div className="flex flex-wrap gap-2">
                                    {discoveryBrief.company_intel.result.technographic_stack.map((tech: string, i: number) => (
                                      <Badge key={i} variant="secondary">{tech}</Badge>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          )}
                        </AccordionContent>
                      </AccordionItem>

                      {/* Contact Verification */}
                      <AccordionItem value="contact">
                        <AccordionTrigger className="text-gray-900 hover:text-gray-700">
                          <div className="flex items-center gap-2">
                            <Mail className="h-4 w-4" />
                            Contact Verification
                            {discoveryBrief.contact_verification?.result?.confidence_score && (
                              <Badge variant="outline" className="ml-2">
                                {discoveryBrief.contact_verification.result.confidence_score}% confidence
                              </Badge>
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-3">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-sm text-gray-500">Email Status</div>
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-900 capitalize">
                                    {discoveryBrief.contact_verification?.result?.email_status || 'Unknown'}
                                  </span>
                                  {discoveryBrief.contact_verification?.result?.email_status === 'verified' ? (
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                  ) : (
                                    <XCircle className="h-4 w-4 text-yellow-600" />
                                  )}
                                </div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-500">Phone Status</div>
                                <div className="flex items-center gap-2">
                                  <span className="text-gray-900 capitalize">
                                    {discoveryBrief.contact_verification?.result?.phone_status || 'Unknown'}
                                  </span>
                                  {discoveryBrief.contact_verification?.result?.phone_status === 'verified' ? (
                                    <CheckCircle className="h-4 w-4 text-green-600" />
                                  ) : (
                                    <XCircle className="h-4 w-4 text-yellow-600" />
                                  )}
                                </div>
                              </div>
                            </div>
                            {discoveryBrief.contact_verification?.result?.verification_issues?.length > 0 && (
                              <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                                <div className="text-sm font-medium text-yellow-900 mb-1">Issues</div>
                                <ul className="text-sm text-yellow-800 space-y-1">
                                  {discoveryBrief.contact_verification.result.verification_issues.map((issue: string, i: number) => (
                                    <li key={i}>• {issue}</li>
                                  ))}
                                </ul>
                              </div>
                            )}
                            {discoveryBrief.contact_verification?.result?.data_gaps?.length > 0 && (
                              <div>
                                <div className="text-sm text-gray-500 mb-1">Missing Data</div>
                                <div className="flex flex-wrap gap-2">
                                  {discoveryBrief.contact_verification.result.data_gaps.map((gap: string, i: number) => (
                                    <Badge key={i} variant="outline" className="text-red-600">{gap}</Badge>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* News & Triggers */}
                      <AccordionItem value="news">
                        <AccordionTrigger className="text-gray-900 hover:text-gray-700">
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4" />
                            News & Buying Triggers
                            {discoveryBrief.news_triggers?.result?.purchase_readiness && (
                              <Badge className={cn(
                                discoveryBrief.news_triggers.result.purchase_readiness === 'high' ? 'bg-green-600' : 'bg-yellow-600',
                                'text-white ml-2'
                              )}>
                                {discoveryBrief.news_triggers.result.purchase_readiness} readiness
                              </Badge>
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4">
                            {discoveryBrief.news_triggers?.result?.recent_news?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Recent News</h5>
                                <div className="space-y-2">
                                  {discoveryBrief.news_triggers.result.recent_news.map((news: NewsItem, i: number) => (
                                    <div key={i} className="p-3 bg-gray-50 rounded-md">
                                      <div className="font-medium text-gray-900">{news.headline}</div>
                                      <div className="text-sm text-gray-600 mt-1">
                                        {news.source} • {news.date}
                                        <Badge variant="outline" className="ml-2 capitalize">{news.relevance}</Badge>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {discoveryBrief.news_triggers?.result?.funding_announcements?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Funding</h5>
                                <div className="space-y-2">
                                  {discoveryBrief.news_triggers.result.funding_announcements.map((funding: FundingAnnouncement, i: number) => (
                                    <div key={i} className="p-3 bg-green-50 border border-green-200 rounded-md">
                                      <div className="font-medium text-green-900">{funding.type} - {funding.amount}</div>
                                      <div className="text-sm text-green-700 mt-1">{funding.date}</div>
                                      {funding.investors?.length > 0 && (
                                        <div className="text-sm text-green-600 mt-1">
                                          Investors: {funding.investors.join(', ')}
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {discoveryBrief.news_triggers?.result?.buyer_intent_signals?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Buyer Intent Signals</h5>
                                <div className="space-y-2">
                                  {discoveryBrief.news_triggers.result.buyer_intent_signals.map((signal: BuyerIntentSignal, i: number) => (
                                    <div key={i} className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                                      <div className="flex items-center justify-between mb-1">
                                        <Badge variant="outline" className="capitalize">{signal.signal_type}</Badge>
                                        <span className="text-sm font-medium text-blue-900">{signal.relevance_score}% relevant</span>
                                      </div>
                                      <div className="text-sm text-blue-800">{signal.description}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {discoveryBrief.news_triggers?.result?.key_triggers?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Key Triggers</h5>
                                <ul className="space-y-1">
                                  {discoveryBrief.news_triggers.result.key_triggers.map((trigger: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                      <CheckCircle className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
                                      {trigger}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>

                      {/* Product Fit Analysis */}
                      <AccordionItem value="fit">
                        <AccordionTrigger className="text-gray-900 hover:text-gray-700">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            Product Fit & ICP Analysis
                            {discoveryBrief.product_fit?.result?.icp_score && (
                              <Badge className="bg-[#3b82f6] text-white ml-2">
                                {discoveryBrief.product_fit.result.icp_score} ICP Score
                              </Badge>
                            )}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <div className="space-y-4">
                            {discoveryBrief.product_fit?.result?.icp_breakdown && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-3">ICP Fit Breakdown</h5>
                                <div className="space-y-3">
                                  <ScoreGauge
                                    score={discoveryBrief.product_fit.result.icp_breakdown.company_size_fit}
                                    label="Company Size Fit"
                                  />
                                  <ScoreGauge
                                    score={discoveryBrief.product_fit.result.icp_breakdown.industry_fit}
                                    label="Industry Fit"
                                  />
                                  <ScoreGauge
                                    score={discoveryBrief.product_fit.result.icp_breakdown.tech_stack_fit}
                                    label="Tech Stack Fit"
                                  />
                                  <ScoreGauge
                                    score={discoveryBrief.product_fit.result.icp_breakdown.budget_fit}
                                    label="Budget Fit"
                                  />
                                  <ScoreGauge
                                    score={discoveryBrief.product_fit.result.icp_breakdown.intent_signals_strength}
                                    label="Intent Signal Strength"
                                  />
                                </div>
                              </div>
                            )}

                            <Separator />

                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <div className="text-sm text-gray-500">Win Probability</div>
                                <div className="text-2xl font-bold text-gray-900">
                                  {discoveryBrief.product_fit?.result?.win_probability}%
                                </div>
                              </div>
                              <div>
                                <div className="text-sm text-gray-500">Similar Won Deals</div>
                                <div className="text-2xl font-bold text-gray-900">
                                  {discoveryBrief.product_fit?.result?.similar_won_deals}
                                </div>
                              </div>
                            </div>

                            {discoveryBrief.product_fit?.result?.discovery_questions?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Discovery Questions</h5>
                                <ol className="space-y-2 list-decimal list-inside">
                                  {discoveryBrief.product_fit.result.discovery_questions.map((q: string, i: number) => (
                                    <li key={i} className="text-gray-700 pl-2">{q}</li>
                                  ))}
                                </ol>
                              </div>
                            )}

                            {discoveryBrief.product_fit?.result?.recommended_next_steps?.length > 0 && (
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Recommended Next Steps</h5>
                                <ul className="space-y-1">
                                  {discoveryBrief.product_fit.result.recommended_next_steps.map((step: string, i: number) => (
                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                      {step}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-green-600 hover:bg-green-700">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark as Qualified
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Export to CRM
                      </Button>
                      <Button variant="outline" onClick={handleGenerateBrief}>
                        <Loader2 className="h-4 w-4 mr-2" />
                        Regenerate Brief
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
