import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { ArrowLeft, Save, Settings as SettingsIcon, BarChart, Users, DollarSign, TrendingUp } from 'lucide-react'

// Inline component for slider setting
function SliderSetting({ label, value, onChange, min = 0, max = 100 }: {
  label: string
  value: number
  onChange: (val: number) => void
  min?: number
  max?: number
}) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <Label className="text-gray-700">{label}</Label>
        <span className="text-sm font-semibold text-gray-900">{value}%</span>
      </div>
      <Slider
        value={[value]}
        onValueChange={(vals) => onChange(vals[0])}
        min={min}
        max={max}
        step={5}
        className="w-full"
      />
    </div>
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
          onClick={() => onNavigate('/')}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
        >
          <BarChart className="h-5 w-5" />
          Dashboard
        </button>

        <button
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#3b82f6] text-white font-medium"
        >
          <SettingsIcon className="h-5 w-5" />
          ICP Settings
        </button>
      </nav>
    </div>
  )
}

export default function Settings() {
  const navigate = useNavigate()

  // ICP Criteria State
  const [industries, setIndustries] = useState('SaaS, Technology, Financial Services')
  const [minEmployees, setMinEmployees] = useState('50')
  const [maxEmployees, setMaxEmployees] = useState('5000')
  const [fundingStages, setFundingStages] = useState('Seed, Series A, Series B, Series C')
  const [minDealSize, setMinDealSize] = useState('25000')
  const [maxDealSize, setMaxDealSize] = useState('500000')
  const [techStack, setTechStack] = useState('Salesforce, HubSpot, Marketo, Outreach')

  // Scoring Weights State
  const [companySizeWeight, setCompanySizeWeight] = useState(20)
  const [industryWeight, setIndustryWeight] = useState(25)
  const [techStackWeight, setTechStackWeight] = useState(15)
  const [budgetWeight, setBudgetWeight] = useState(20)
  const [intentSignalsWeight, setIntentSignalsWeight] = useState(20)

  const totalWeight = companySizeWeight + industryWeight + techStackWeight + budgetWeight + intentSignalsWeight

  const handleSave = () => {
    // In a real app, this would save to backend/localStorage
    alert('ICP settings saved successfully!')
  }

  const handleReset = () => {
    setIndustries('SaaS, Technology, Financial Services')
    setMinEmployees('50')
    setMaxEmployees('5000')
    setFundingStages('Seed, Series A, Series B, Series C')
    setMinDealSize('25000')
    setMaxDealSize('500000')
    setTechStack('Salesforce, HubSpot, Marketo, Outreach')
    setCompanySizeWeight(20)
    setIndustryWeight(25)
    setTechStackWeight(15)
    setBudgetWeight(20)
    setIntentSignalsWeight(20)
  }

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      <Sidebar onNavigate={navigate} />

      <div className="ml-64 p-8">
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

          <div>
            <h1 className="text-3xl font-bold text-gray-900">ICP Settings</h1>
            <p className="text-gray-600 mt-1">Configure ideal customer profile criteria and scoring weights</p>
          </div>
        </div>

        <div className="max-w-4xl space-y-6">
          {/* ICP Criteria */}
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Ideal Customer Profile Criteria</CardTitle>
              <CardDescription>Define the characteristics of your ideal customers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="industries" className="text-gray-700">Target Industries</Label>
                <Input
                  id="industries"
                  value={industries}
                  onChange={(e) => setIndustries(e.target.value)}
                  placeholder="e.g., SaaS, Technology, Healthcare"
                />
                <p className="text-sm text-gray-500">Comma-separated list of industries</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minEmployees" className="text-gray-700">Minimum Employees</Label>
                  <Input
                    id="minEmployees"
                    type="number"
                    value={minEmployees}
                    onChange={(e) => setMinEmployees(e.target.value)}
                    placeholder="50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxEmployees" className="text-gray-700">Maximum Employees</Label>
                  <Input
                    id="maxEmployees"
                    type="number"
                    value={maxEmployees}
                    onChange={(e) => setMaxEmployees(e.target.value)}
                    placeholder="5000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="fundingStages" className="text-gray-700">Funding Stages</Label>
                <Input
                  id="fundingStages"
                  value={fundingStages}
                  onChange={(e) => setFundingStages(e.target.value)}
                  placeholder="e.g., Seed, Series A, Series B"
                />
                <p className="text-sm text-gray-500">Comma-separated list of acceptable funding stages</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="minDealSize" className="text-gray-700">Minimum Deal Size ($)</Label>
                  <Input
                    id="minDealSize"
                    type="number"
                    value={minDealSize}
                    onChange={(e) => setMinDealSize(e.target.value)}
                    placeholder="25000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxDealSize" className="text-gray-700">Maximum Deal Size ($)</Label>
                  <Input
                    id="maxDealSize"
                    type="number"
                    value={maxDealSize}
                    onChange={(e) => setMaxDealSize(e.target.value)}
                    placeholder="500000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="techStack" className="text-gray-700">Target Technographics</Label>
                <Input
                  id="techStack"
                  value={techStack}
                  onChange={(e) => setTechStack(e.target.value)}
                  placeholder="e.g., Salesforce, HubSpot, Marketo"
                />
                <p className="text-sm text-gray-500">Technologies that indicate good fit (comma-separated)</p>
              </div>
            </CardContent>
          </Card>

          {/* Scoring Weights */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-gray-900">Lead Scoring Weights</CardTitle>
                  <CardDescription>Adjust the importance of each scoring factor</CardDescription>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-500">Total Weight</div>
                  <div className={`text-2xl font-bold ${totalWeight === 100 ? 'text-green-600' : 'text-red-600'}`}>
                    {totalWeight}%
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {totalWeight !== 100 && (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-md">
                  <p className="text-sm text-yellow-800">
                    Warning: Total weight should equal 100%. Current total: {totalWeight}%
                  </p>
                </div>
              )}

              <SliderSetting
                label="Company Size Fit"
                value={companySizeWeight}
                onChange={setCompanySizeWeight}
              />

              <SliderSetting
                label="Industry Fit"
                value={industryWeight}
                onChange={setIndustryWeight}
              />

              <SliderSetting
                label="Tech Stack Fit"
                value={techStackWeight}
                onChange={setTechStackWeight}
              />

              <SliderSetting
                label="Budget Fit"
                value={budgetWeight}
                onChange={setBudgetWeight}
              />

              <SliderSetting
                label="Intent Signals Strength"
                value={intentSignalsWeight}
                onChange={setIntentSignalsWeight}
              />
            </CardContent>
          </Card>

          {/* Historical Patterns */}
          <Card>
            <CardHeader>
              <CardTitle className="text-gray-900">Historical Win Patterns</CardTitle>
              <CardDescription>Upload historical deal data to improve scoring accuracy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h4 className="font-medium text-gray-900 mb-2">Upload Historical Data</h4>
                <p className="text-sm text-gray-600 mb-4">
                  Upload a CSV file with your historical won/lost deals to train the scoring model
                </p>
                <Button variant="outline">
                  Choose CSV File
                </Button>
              </div>

              <div className="text-sm text-gray-500">
                <p className="font-medium mb-1">Expected CSV format:</p>
                <code className="block bg-gray-100 p-3 rounded text-xs">
                  company_name, industry, employees, funding_stage, deal_size, tech_stack, outcome
                </code>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex justify-between items-center">
                <Button variant="outline" onClick={handleReset}>
                  Reset to Defaults
                </Button>
                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => navigate('/')}>
                    Cancel
                  </Button>
                  <Button
                    onClick={handleSave}
                    className="bg-[#3b82f6] hover:bg-[#2563eb]"
                    disabled={totalWeight !== 100}
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Save Settings
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats Info */}
          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-blue-900 mb-1">How ICP Scoring Works</h4>
                  <p className="text-sm text-blue-800">
                    The AI agents analyze each lead against your ICP criteria and assign weighted scores.
                    Leads that closely match your ideal profile receive higher scores, helping you prioritize
                    your outreach efforts. The system learns from your historical patterns to improve accuracy over time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
