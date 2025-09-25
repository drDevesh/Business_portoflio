import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Users, 
  Calendar, 
  BarChart3, 
  PieChart, 
  Target, 
  Award,
  ArrowUp,
  ArrowDown,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Building2,
  Briefcase,
  TrendingDown
} from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [animationTrigger, setAnimationTrigger] = useState(false);

  useEffect(() => {
    setAnimationTrigger(true);
  }, []);

  const metrics = [
    { label: 'Annual Revenue', value: '$2.4M', change: '+28%', trend: 'up' },
    { label: 'Active Clients', value: '150+', change: '+35%', trend: 'up' },
    { label: 'Market Share', value: '12.5%', change: '+4.2%', trend: 'up' },
    { label: 'Profit Margin', value: '32%', change: '+6%', trend: 'up' }
  ];

  const investments = [
    { category: 'Equipment', amount: 450000, percentage: 35, color: 'bg-blue-500' },
    { category: 'Inventory', amount: 320000, percentage: 25, color: 'bg-green-500' },
    { category: 'Operations', amount: 256000, percentage: 20, color: 'bg-yellow-500' },
    { category: 'Marketing', amount: 128000, percentage: 10, color: 'bg-purple-500' },
    { category: 'R&D', amount: 128000, percentage: 10, color: 'bg-red-500' }
  ];

  const marketData = [
    { quarter: 'Q1 2024', revenue: 580000, profit: 185600 },
    { quarter: 'Q2 2024', revenue: 620000, profit: 198400 },
    { quarter: 'Q3 2024', revenue: 680000, profit: 217600 },
    { quarter: 'Q4 2024', revenue: 750000, profit: 240000 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">MOIN EVENTS</h1>
                <p className="text-sm text-slate-400"></p>
              </div>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              {['overview', 'investments', 'market', 'projections'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-amber-500 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">
              Transforming Events Through
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                {' '}Premium Service
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
              Leading the $12B event furniture market with innovative solutions, sustainable practices, 
              and unmatched service quality. Join us in revolutionizing the events industry.
            </p>
          </div>

          {/* Key Metrics Dashboard */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className={`bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-amber-500/30 transition-all duration-300 ${
                  animationTrigger ? 'animate-fadeInUp' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-amber-500/20 to-orange-500/20 rounded-lg flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-amber-400" />
                  </div>
                  <div className={`flex items-center text-sm ${
                    metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {metric.trend === 'up' ? <ArrowUp className="h-4 w-4" /> : <ArrowDown className="h-4 w-4" />}
                    {metric.change}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
                <p className="text-slate-400 text-sm">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* Business Value Proposition */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-2xl font-bold text-white mb-6">Market Leadership</h3>
                  <div className="space-y-4">
                    <div className="flex items-center text-slate-300">
                      <Award className="h-5 w-5 text-amber-400 mr-3" />
                      #1 Event Furniture Provider in 5 Major Cities
                    </div>
                    <div className="flex items-center text-slate-300">
                      <Target className="h-5 w-5 text-green-400 mr-3" />
                      95% Client Retention Rate
                    </div>
                    <div className="flex items-center text-slate-300">
                      <Users className="h-5 w-5 text-blue-400 mr-3" />
                      150+ Corporate Clients
                    </div>
                    <div className="flex items-center text-slate-300">
                      <Calendar className="h-5 w-5 text-purple-400 mr-3" />
                      2,000+ Events Serviced Annually
                    </div>
                  </div>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-2xl font-bold text-white mb-6">Growth Trajectory</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Revenue Growth', value: '28%', color: 'text-green-400' },
                      { label: 'Market Expansion', value: '35%', color: 'text-blue-400' },
                      { label: 'Profit Increase', value: '42%', color: 'text-amber-400' },
                      { label: 'Client Acquisition', value: '55%', color: 'text-purple-400' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <span className="text-slate-300">{item.label}</span>
                        <span className={`font-bold ${item.color}`}>{item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revenue Chart */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                <h3 className="text-2xl font-bold text-white mb-6">Quarterly Performance</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {marketData.map((quarter, index) => (
                    <div key={index} className="text-center">
                      <div className="mb-4">
                        <div 
                          className="w-full bg-slate-700 rounded-lg h-32 flex flex-col justify-end overflow-hidden"
                        >
                          <div 
                            className="bg-gradient-to-t from-green-500 to-green-400 transition-all duration-1000"
                            style={{ 
                              height: `${(quarter.profit / 250000) * 100}%`,
                              animationDelay: `${index * 200}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                      <h4 className="text-white font-semibold mb-1">{quarter.quarter}</h4>
                      <p className="text-slate-400 text-sm">Revenue: ${(quarter.revenue / 1000).toFixed(0)}K</p>
                      <p className="text-green-400 text-sm">Profit: ${(quarter.profit / 1000).toFixed(0)}K</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'investments' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Investment Portfolio</h2>
                <p className="text-slate-300 text-lg">Strategic allocation of $1.28M in growth investments</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Investment Breakdown */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-6">Capital Allocation</h3>
                  <div className="space-y-4">
                    {investments.map((investment, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between text-slate-300">
                          <span>{investment.category}</span>
                          <span>${(investment.amount / 1000).toFixed(0)}K ({investment.percentage}%)</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-3">
                          <div 
                            className={`h-3 rounded-full ${investment.color} transition-all duration-1000`}
                            style={{ 
                              width: `${investment.percentage}%`,
                              animationDelay: `${index * 100}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* ROI Metrics */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-6">Return on Investment</h3>
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-green-400 mb-2">247%</div>
                      <div className="text-slate-400">5-Year ROI</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-400 mb-1">18 mo</div>
                        <div className="text-slate-400 text-sm">Payback Period</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-amber-400 mb-1">32%</div>
                        <div className="text-slate-400 text-sm">IRR</div>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-slate-600">
                      <div className="flex justify-between text-slate-300 mb-2">
                        <span>Investment Recovery</span>
                        <span>78%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-400 to-green-500 h-2 rounded-full w-3/4"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'market' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Market Analysis</h2>
                <p className="text-slate-300 text-lg">Industry trends and competitive positioning</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Market Size */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-green-400 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-white mb-2">$12.4B</div>
                    <div className="text-slate-400 mb-4">Global Market Size</div>
                    <div className="text-green-400 font-semibold">+8.2% CAGR</div>
                  </div>
                </div>

                {/* Market Share */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                  <div className="text-center">
                    <PieChart className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-white mb-2">12.5%</div>
                    <div className="text-slate-400 mb-4">Regional Market Share</div>
                    <div className="text-blue-400 font-semibold">+4.2% YoY</div>
                  </div>
                </div>

                {/* Competitive Advantage */}
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700">
                  <div className="text-center">
                    <Award className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                    <div className="text-3xl font-bold text-white mb-2">#1</div>
                    <div className="text-slate-400 mb-4">Market Position</div>
                    <div className="text-amber-400 font-semibold">Premium Segment</div>
                  </div>
                </div>
              </div>

              {/* Market Trends */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6">Key Market Trends</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">Sustainable Materials Demand</h4>
                        <p className="text-slate-400 text-sm">65% increase in eco-friendly furniture requests</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">Hybrid Event Growth</h4>
                        <p className="text-slate-400 text-sm">40% growth in hybrid event furniture needs</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-amber-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">Premium Service Focus</h4>
                        <p className="text-slate-400 text-sm">Clients willing to pay 25% more for premium service</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-3 mr-4 flex-shrink-0"></div>
                      <div>
                        <h4 className="text-white font-semibold mb-1">Technology Integration</h4>
                        <p className="text-slate-400 text-sm">Smart furniture solutions gaining 30% market traction</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projections' && (
            <div className="space-y-8">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">Financial Projections</h2>
                <p className="text-slate-300 text-lg">5-year growth outlook and investment opportunities</p>
              </div>

              {/* Revenue Projections */}
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                <h3 className="text-xl font-bold text-white mb-6">Revenue & Profit Projections (2024-2028)</h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {[
                    { year: '2024', revenue: 2.4, profit: 0.77 },
                    { year: '2025', revenue: 3.1, profit: 1.12 },
                    { year: '2026', revenue: 4.0, profit: 1.56 },
                    { year: '2027', revenue: 5.2, profit: 2.18 },
                    { year: '2028', revenue: 6.8, profit: 2.99 }
                  ].map((data, index) => (
                    <div key={index} className="text-center">
                      <div className="mb-4">
                        <div className="w-full bg-slate-700 rounded-lg h-40 flex flex-col justify-end overflow-hidden relative">
                          <div 
                            className="bg-gradient-to-t from-blue-500 to-blue-400 transition-all duration-1000"
                            style={{ 
                              height: `${(data.revenue / 7) * 100}%`,
                              animationDelay: `${index * 200}ms`
                            }}
                          ></div>
                          <div 
                            className="bg-gradient-to-t from-green-500 to-green-400 transition-all duration-1000 absolute bottom-0 w-1/2"
                            style={{ 
                              height: `${(data.profit / 7) * 100}%`,
                              animationDelay: `${index * 200 + 100}ms`
                            }}
                          ></div>
                        </div>
                      </div>
                      <h4 className="text-white font-semibold mb-2">{data.year}</h4>
                      <p className="text-blue-400 text-sm">Revenue: ${data.revenue}M</p>
                      <p className="text-green-400 text-sm">Profit: ${data.profit}M</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment Opportunities */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-6">Investment Opportunity</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Seeking Investment</span>
                      <span className="text-white font-semibold">$2.5M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Equity Offered</span>
                      <span className="text-white font-semibold">15-25%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Use of Funds</span>
                      <span className="text-white font-semibold">Expansion</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Expected ROI</span>
                      <span className="text-green-400 font-semibold">300%+ (5 years)</span>
                    </div>
                  </div>
                  <button className="w-full mt-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300">
                    Request Investment Deck
                  </button>
                </div>

                <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700">
                  <h3 className="text-xl font-bold text-white mb-6">Projected Milestones</h3>
                  <div className="space-y-4">
                    {[
                      { milestone: 'Market Expansion to 3 New Cities', timeline: '2024 Q2' },
                      { milestone: 'Launch Sustainable Product Line', timeline: '2024 Q4' },
                      { milestone: 'Technology Platform Integration', timeline: '2025 Q1' },
                      { milestone: 'International Market Entry', timeline: '2025 Q3' },
                      { milestone: 'IPO Preparation', timeline: '2027 Q4' }
                    ].map((item, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-amber-400 rounded-full mr-4"></div>
                        <div className="flex-1">
                          <div className="text-white font-medium">{item.milestone}</div>
                          <div className="text-slate-400 text-sm">{item.timeline}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Contact/CTA Section */}
      <footer className="bg-slate-800/50 backdrop-blur-sm border-t border-slate-700 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Ready to Partner With Us?</h2>
            <p className="text-slate-300 mb-8">Join the leading investors backing the future of event experiences</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold px-8 py-3 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center">
                <Briefcase className="h-5 w-5 mr-2" />
                Schedule Investor Meeting
              </button>
              <button className="border border-slate-600 text-slate-300 hover:text-white font-semibold px-8 py-3 rounded-lg hover:border-amber-500 transition-all duration-300 flex items-center justify-center">
                <Mail className="h-5 w-5 mr-2" />
                Request Full Prospectus
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-slate-700">
            <div className="text-center">
              <MapPin className="h-6 w-6 text-amber-400 mx-auto mb-2" />
              <div className="text-white font-semibold mb-1">Headquarters</div>
              <div className="text-slate-400">San Francisco, CA</div>
            </div>
            <div className="text-center">
              <Phone className="h-6 w-6 text-amber-400 mx-auto mb-2" />
              <div className="text-white font-semibold mb-1">Investor Relations</div>
              <div className="text-slate-400">+1 (555) 123-4567</div>
            </div>
            <div className="text-center">
              <Mail className="h-6 w-6 text-amber-400 mx-auto mb-2" />
              <div className="text-white font-semibold mb-1">Email</div>
              <div className="text-slate-400">investors@canopyfurniture.com</div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;