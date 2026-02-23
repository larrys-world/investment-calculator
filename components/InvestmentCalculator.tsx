'use client'

import { useState, useEffect } from 'react'
import { Calculator, TrendingUp, DollarSign, Calendar } from 'lucide-react'

export default function InvestmentCalculator() {
  const [initialInvestment, setInitialInvestment] = useState('10000')
  const [monthlyContribution, setMonthlyContribution] = useState('500')
  const [annualReturn, setAnnualReturn] = useState('8')
  const [investmentYears, setInvestmentYears] = useState('10')
  const [result, setResult] = useState<any>(null)

  const calculateInvestment = () => {
    const principal = parseFloat(initialInvestment) || 0
    const monthly = parseFloat(monthlyContribution) || 0
    const rate = parseFloat(annualReturn) / 100 || 0
    const years = parseFloat(investmentYears) || 0
    
    let currentValue = principal
    const totalContributions = principal + (monthly * 12 * years)
    
    // Calculate compound interest with monthly contributions
    const monthlyRate = rate / 12
    const months = years * 12
    
    // Future value with monthly contributions formula
    const futureValue = principal * Math.pow(1 + monthlyRate, months) +
      monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate)
    
    const totalReturn = futureValue - totalContributions
    const totalReturnPercent = (totalReturn / totalContributions) * 100
    
    setResult({
      finalValue: futureValue,
      totalContributions,
      totalReturn,
      totalReturnPercent
    })
  }

  useEffect(() => {
    calculateInvestment()
  }, [initialInvestment, monthlyContribution, annualReturn, investmentYears])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Initial Investment
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="number"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="10,000"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monthly Contribution
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="number"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Expected Annual Return (%)
            </label>
            <div className="relative">
              <TrendingUp className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="number"
                value={annualReturn}
                onChange={(e) => setAnnualReturn(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="8"
                step="0.1"
              />
            </div>
            <p className="mt-1 text-sm text-gray-500">
              S&P 500 historical average: ~10%
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Investment Period (Years)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <input
                type="number"
                value={investmentYears}
                onChange={(e) => setInvestmentYears(e.target.value)}
                className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="10"
              />
            </div>
          </div>
        </div>

        {/* Results Section */}
        {result && (
          <div className="space-y-6">
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Investment Summary
              </h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Future Value</p>
                  <p className="text-3xl font-bold text-blue-600">
                    {formatCurrency(result.finalValue)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Invested</p>
                    <p className="text-lg font-semibold">
                      {formatCurrency(result.totalContributions)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Return</p>
                    <p className="text-lg font-semibold text-green-600">
                      {formatCurrency(result.totalReturn)}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600">Return Percentage</p>
                  <p className="text-lg font-semibold">
                    {result.totalReturnPercent.toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
              <h3 className="text-lg font-semibold mb-2">
                Ready to Start Investing?
              </h3>
              <p className="text-sm mb-4">
                Open an investment account and start building your wealth today.
              </p>
              <button className="w-full bg-white text-blue-600 font-medium py-2 px-4 rounded hover:bg-gray-50 transition-colors">
                Compare Investment Platforms
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}