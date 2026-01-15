import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Search, BarChart, TrendingUp, Users, Settings as SettingsIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

// TypeScript interfaces based on sample data
interface Lead {
  id: string
  name: string
  email: string
  company: string
  title: string
  submissionDate: string
  leadScore: number
  status: 'new' | 'qualified' | 'contacted' | 'unqualified'
  employees: number
  fundingStage: string
  formData?: string
}

// Sample lead data
const SAMPLE_LEADS: Lead[] = [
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
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    email: 'm.rodriguez@techstart.io',
    company: 'TechStart',
    title: 'CTO',
    submissionDate: '2026-01-13',
    leadScore: 62,
    status: 'contacted',
    employees: 25,
    fundingStage: 'Seed',
    formData: 'Interested in enterprise plan pricing'
  },
  {
    id: '3',
    name: 'Jennifer Liu',
    email: 'jliu@enterprise.com',
    company: 'Enterprise Solutions',
    title: 'Director of Sales',
    submissionDate: '2026-01-12',
    leadScore: 91,
    status: 'qualified',
    employees: 5000,
    fundingStage: 'Public',
    formData: 'Looking for sales enablement platform for team of 200+'
  },
  {
    id: '4',
    name: 'Alex Kumar',
    email: 'alex@startup.dev',
    company: 'Startup Dev',
    title: 'Founder',
    submissionDate: '2026-01-11',
    leadScore: 45,
    status: 'unqualified',
    employees: 8,
    fundingStage: 'Pre-seed',
    formData: 'Free trial request'
  },
  {
    id: '5',
    name: 'Emily Watson',
    email: 'e.watson@growth.co',
    company: 'Growth Co',
    title: 'Head of Revenue',
    submissionDate: '2026-01-10',
    leadScore: 78,
    status: 'contacted',
    employees: 85,
    fundingStage: 'Series A',
    formData: 'Schedule product walkthrough'
  }
]

// Inline component for score badge
function ScoreBadge({ score }: { score: number }) {
  const variant = score >= 80 ? 'default' : score >= 60 ? 'secondary' : 'outline'
  const colorClass = score >= 80 ? 'bg-green-600 hover:bg-green-700' : score >= 60 ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-red-600 hover:bg-red-700'

  return (
    <Badge className={cn(variant === 'default' ? colorClass : '', 'text-white font-semibold')}>
      {score}
    </Badge>
  )
}

// Inline component for status badge
function StatusBadge({ status }: { status: Lead['status'] }) {
  const colors = {
    new: 'bg-blue-600 hover:bg-blue-700',
    qualified: 'bg-green-600 hover:bg-green-700',
    contacted: 'bg-purple-600 hover:bg-purple-700',
    unqualified: 'bg-gray-600 hover:bg-gray-700'
  }

  return (
    <Badge className={cn(colors[status], 'text-white capitalize')}>
      {status}
    </Badge>
  )
}

// Inline component for stats card
function StatsCard({ title, value, subtitle, icon: Icon }: {
  title: string
  value: string | number
  subtitle: string
  icon: any
}) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">{title}</CardTitle>
        <Icon className="h-4 w-4 text-gray-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <p className="text-xs text-gray-500 mt-1">{subtitle}</p>
      </CardContent>
    </Card>
  )
}

// Sidebar navigation component
function Sidebar({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="w-64 bg-[#1a1f36] h-screen fixed left-0 top-0 text-white p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Lead Discovery</h1>
        <p className="text-sm text-gray-400 mt-1">Brief Generator</p>
      </div>

      <nav className="space-y-2">
        <button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#3b82f6] text-white font-medium"
        >
          <BarChart className="h-5 w-5" />
          Dashboard
        </button>

        <button
          onClick={() => onNavigate('/settings')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
        >
          <SettingsIcon className="h-5 w-5" />
          ICP Settings
        </button>
      </nav>
    </div>
  )
}

export default function Home() {
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [scoreFilter, setScoreFilter] = useState<string>('all')

  // Filtered leads
  const filteredLeads = useMemo(() => {
    return SAMPLE_LEADS.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           lead.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter

      const matchesScore = scoreFilter === 'all' ||
        (scoreFilter === 'high' && lead.leadScore >= 80) ||
        (scoreFilter === 'medium' && lead.leadScore >= 60 && lead.leadScore < 80) ||
        (scoreFilter === 'low' && lead.leadScore < 60)

      return matchesSearch && matchesStatus && matchesScore
    })
  }, [searchQuery, statusFilter, scoreFilter])

  // Calculate stats
  const totalLeads = SAMPLE_LEADS.length
  const avgScore = Math.round(SAMPLE_LEADS.reduce((sum, l) => sum + l.leadScore, 0) / SAMPLE_LEADS.length)
  const qualifiedCount = SAMPLE_LEADS.filter(l => l.status === 'qualified').length
  const conversionRate = Math.round((qualifiedCount / totalLeads) * 100)

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar onNavigate={navigate} />

      <div className="ml-64 p-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Lead Dashboard</h2>
          <p className="text-gray-600 mt-1">Monitor and qualify inbound leads with AI-powered discovery</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Leads"
            value={totalLeads}
            subtitle="All time"
            icon={Users}
          />
          <StatsCard
            title="Average Score"
            value={avgScore}
            subtitle="Across all leads"
            icon={TrendingUp}
          />
          <StatsCard
            title="Qualified Leads"
            value={qualifiedCount}
            subtitle={`${conversionRate}% conversion rate`}
            icon={BarChart}
          />
          <StatsCard
            title="High Priority"
            value={SAMPLE_LEADS.filter(l => l.leadScore >= 80).length}
            subtitle="Score 80+"
            icon={TrendingUp}
          />
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search leads..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="new">New</SelectItem>
                  <SelectItem value="contacted">Contacted</SelectItem>
                  <SelectItem value="qualified">Qualified</SelectItem>
                  <SelectItem value="unqualified">Unqualified</SelectItem>
                </SelectContent>
              </Select>

              <Select value={scoreFilter} onValueChange={setScoreFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by score" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Scores</SelectItem>
                  <SelectItem value="high">High (80+)</SelectItem>
                  <SelectItem value="medium">Medium (60-79)</SelectItem>
                  <SelectItem value="low">Low (&lt;60)</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('')
                  setStatusFilter('all')
                  setScoreFilter('all')
                }}
              >
                Clear Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Lead Table */}
        <Card>
          <CardHeader>
            <CardTitle className="text-gray-900">Lead Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-gray-700">Lead Name</TableHead>
                  <TableHead className="text-gray-700">Company</TableHead>
                  <TableHead className="text-gray-700">Title</TableHead>
                  <TableHead className="text-gray-700">Submission Date</TableHead>
                  <TableHead className="text-gray-700">Lead Score</TableHead>
                  <TableHead className="text-gray-700">Status</TableHead>
                  <TableHead className="text-gray-700">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead) => (
                    <TableRow
                      key={lead.id}
                      className="cursor-pointer hover:bg-gray-50"
                      onClick={() => navigate(`/lead/${lead.id}`)}
                    >
                      <TableCell className="font-medium text-gray-900">
                        <div>{lead.name}</div>
                        <div className="text-sm text-gray-500">{lead.email}</div>
                      </TableCell>
                      <TableCell className="text-gray-700">
                        <div>{lead.company}</div>
                        <div className="text-sm text-gray-500">{lead.employees} employees</div>
                      </TableCell>
                      <TableCell className="text-gray-700">{lead.title}</TableCell>
                      <TableCell className="text-gray-700">
                        {new Date(lead.submissionDate).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </TableCell>
                      <TableCell>
                        <ScoreBadge score={lead.leadScore} />
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={lead.status} />
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation()
                            navigate(`/lead/${lead.id}`)
                          }}
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-gray-500 py-8">
                      No leads found matching your filters
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
