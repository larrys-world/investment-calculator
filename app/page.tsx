import InvestmentCalculator from '@/components/InvestmentCalculator'
import type { Metadata } from 'next'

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
  return (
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

        <section className="mt-16 prose prose-lg max-w-4xl mx-auto">
          <h2>Understanding Investment Returns</h2>
          <p>
            Investment returns are the profits or losses you make on your investments. 
            Understanding how to calculate and project returns is crucial for making 
            informed financial decisions.
          </p>

          <h3>Key Concepts</h3>
          <ul>
            <li><strong>ROI (Return on Investment)</strong>: The percentage gain or loss on an investment relative to its cost</li>
            <li><strong>Compound Interest</strong>: Interest calculated on the initial principal and accumulated interest</li>
            <li><strong>Annual Return</strong>: The average yearly return over the investment period</li>
            <li><strong>Time Value of Money</strong>: The concept that money today is worth more than the same amount in the future</li>
          </ul>

          <h3>Investment Strategies</h3>
          <p>
            Different investment strategies suit different goals:
          </p>
          <ul>
            <li><strong>Conservative</strong>: 3-5% annual returns (bonds, savings)</li>
            <li><strong>Moderate</strong>: 6-8% annual returns (balanced portfolio)</li>
            <li><strong>Aggressive</strong>: 9-12% annual returns (stocks, growth funds)</li>
          </ul>

          <h3>Frequently Asked Questions</h3>
          
          <h4>What is a good ROI?</h4>
          <p>
            A "good" ROI depends on your risk tolerance and investment timeline. 
            The S&P 500 has historically averaged about 10% annual returns, but 
            past performance doesn't guarantee future results.
          </p>

          <h4>How does compound interest work?</h4>
          <p>
            Compound interest is calculated on your principal plus any accumulated 
            interest. For example, $1,000 at 10% annual interest becomes $1,100 
            after one year, then $1,210 after two years (10% of $1,100).
          </p>

          <h4>Should I include inflation in my calculations?</h4>
          <p>
            Yes, for long-term planning. Historical inflation averages 2-3% annually. 
            Our calculator can show both nominal and inflation-adjusted returns.
          </p>
        </section>

        <footer className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-600">
          <p className="mb-4">
            © 2024 Investment Calculator. Educational tool only - not financial advice.
          </p>
          <p className="text-sm">
            Always consult with a qualified financial advisor before making investment decisions.
          </p>
        </footer>
      </div>
    </main>
  )
}