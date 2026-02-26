import InvestmentCalculator from '@/components/InvestmentCalculator'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import RelatedTools from './RelatedTools'

// Dynamically import monetization to avoid SSR issues
const MonetizationWrapper = dynamic(
  () => import('@/components/monetization/MonetizationWrapper').then(mod => mod.MonetizationWrapper),
  { ssr: false }
)

export const metadata: Metadata = {
  title: 'Investment Return Calculator - ROI, Compound Interest & 401k Calculator',
  description: 'Free investment calculator to analyze ROI, compound interest, 401k growth, and investment returns. Compare investment strategies and plan your financial future.',
  keywords: 'investment calculator, roi calculator, compound interest calculator, 401k calculator, investment return calculator, retirement calculator',
  openGraph: {
    title: 'Investment Return Calculator - ROI & Compound Interest',
    description: 'Calculate investment returns, compound interest, and 401k growth. Free tool to plan your financial future.',
    type: 'website',
  },
}

export default function Home() {
  // AdSense configuration - Replace with actual values when operator provides them
  const adConfig = {
    adClient: 'ca-pub-XXXXXXXXXXXXXXXX', // Replace with actual AdSense publisher ID
    adSlots: {
      headerSlot: 'XXXXXXXXXX', // Replace with actual header ad slot ID
      footerSlot: 'YYYYYYYYYY', // Replace with actual footer ad slot ID
      sidebarSlot: 'ZZZZZZZZZZ', // Replace with actual sidebar ad slot ID
    },
    showEmailCapture: true,
    emailConfig: {
      title: 'Get Investment Tips & Market Updates',
      description: 'Subscribe to our newsletter for investment strategies and market insights.',
      buttonText: 'Subscribe',
      privacyText: 'We respect your privacy. Unsubscribe at any time.'
    },
    layout: 'minimal' // Using minimal layout for better UX
  }

  return (
    <MonetizationWrapper {...adConfig}>
      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Investment Return Calculator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Calculate ROI, compound interest, and project your investment growth. 
              Plan your financial future with our comprehensive investment tools.
            </p>
          </header>

          <InvestmentCalculator />

          <RelatedTools currentTool="investment-calculator" className="mt-8" />

          <section className="mt-12 prose prose-lg max-w-4xl mx-auto">
            <h2>How to Use This Investment Calculator</h2>
            <p>
              Our investment calculator helps you project the future value of your investments 
              by accounting for initial investment, regular contributions, expected returns, 
              and time horizon.
            </p>
            
            <h3>Key Features:</h3>
            <ul>
              <li><strong>Compound Interest:</strong> See how your money grows exponentially over time</li>
              <li><strong>Regular Contributions:</strong> Factor in monthly investments</li>
              <li><strong>Visual Charts:</strong> Understand your investment growth at a glance</li>
              <li><strong>ROI Analysis:</strong> Calculate your total return on investment</li>
            </ul>

            <h3>Investment Strategies:</h3>
            <ul>
              <li><strong>401(k) Planning:</strong> Use 6-8% returns for conservative estimates</li>
              <li><strong>Stock Market:</strong> Historical average is around 10% annually</li>
              <li><strong>Index Funds:</strong> Typically return 7-10% over long periods</li>
              <li><strong>Bonds:</strong> Usually return 3-5% with lower risk</li>
            </ul>

            <h3>Tips for Success:</h3>
            <ul>
              <li>Start early to maximize compound interest</li>
              <li>Increase contributions when possible</li>
              <li>Diversify your investment portfolio</li>
              <li>Consider tax-advantaged accounts</li>
              <li>Review and adjust regularly</li>
            </ul>

            <p className="text-sm text-gray-600 mt-8">
              <strong>Disclaimer:</strong> This calculator provides estimates for educational purposes only. 
              Actual investment returns will vary. Past performance does not guarantee future results. 
              Consult with a financial advisor for personalized investment advice.
            </p>
          </section>
        </div>
      </main>
    </MonetizationWrapper>
  )
}