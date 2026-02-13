"use client";

import dynamic from "next/dynamic";

const Calculator = dynamic(() => import("@/components/Calculator"), {
  ssr: false,
  loading: () => (
    <div className="animate-pulse space-y-4">
      <div className="h-64 bg-gray-200 rounded-2xl" />
      <div className="h-96 bg-gray-200 rounded-2xl" />
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
          {/* Disclaimer banner */}
          <div className="bg-blue-800/60 border border-blue-700 rounded-lg px-4 py-2 mb-6 text-center">
            <p className="text-xs sm:text-sm text-blue-100">
              This is an independent calculator tool and is{" "}
              <strong className="text-white">not affiliated with the U.S. Government</strong>.
              For official information visit{" "}
              <a
                href="https://trumpaccounts.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-white hover:text-blue-200"
              >
                trumpaccounts.gov
              </a>
            </p>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="flex gap-0.5">
              <div className="w-2 h-8 bg-red-500 rounded-sm" />
              <div className="w-2 h-8 bg-white rounded-sm" />
              <div className="w-2 h-8 bg-blue-400 rounded-sm" />
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">
              Trump Account Calculator
            </h1>
          </div>
          <p className="text-blue-200 text-sm sm:text-base max-w-2xl">
            See how your child&apos;s Trump Account could grow over time. Explore the impact of
            the $1,000 Treasury seed, annual contributions, and employer matches with
            tax-deferred S&P 500 investing.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        <Calculator />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
          <div className="space-y-3 text-xs text-gray-500">
            <p>
              <strong className="text-gray-700">Disclaimer:</strong> This calculator provides
              estimates for educational purposes only. It is not financial advice. Actual
              returns will vary. Past S&P 500 performance does not guarantee future results.
            </p>
            <p>
              Tax calculations are simplified estimates. Consult a tax professional for your
              specific situation. Program rules are based on current legislation and may change.
            </p>
            <p>
              This website is not affiliated with, endorsed by, or connected to the United
              States Government, the U.S. Treasury, or the IRS. For official information, visit{" "}
              <a
                href="https://trumpaccounts.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                trumpaccounts.gov
              </a>{" "}
              or the{" "}
              <a
                href="https://www.irs.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                IRS website
              </a>
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
