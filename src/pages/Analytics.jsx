import React, { useState } from 'react'
import { BarChart, LineChart, PieChart, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ChartContainer from '../components/ChartContainer'
import TransactionTable from '../components/TransactionTable'

export default function Analytics() {
  const { transactions, flowData } = useApp()
  const [timeRange, setTimeRange] = useState('24h')
  const [selectedChain, setSelectedChain] = useState('all')

  const timeRanges = [
    { value: '1h', label: '1 Hour' },
    { value: '24h', label: '24 Hours' },
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' }
  ]

  const chains = ['all', 'ethereum', 'polygon', 'arbitrum', 'base']

  // Filter transactions based on time range and chain
  const getTimeRangeMs = (range) => {
    switch (range) {
      case '1h': return 60 * 60 * 1000
      case '24h': return 24 * 60 * 60 * 1000
      case '7d': return 7 * 24 * 60 * 60 * 1000
      case '30d': return 30 * 24 * 60 * 60 * 1000
      default: return 24 * 60 * 60 * 1000
    }
  }

  const filteredTransactions = transactions.filter(tx => {
    const timeFilter = new Date(tx.timestamp) > new Date(Date.now() - getTimeRangeMs(timeRange))
    const chainFilter = selectedChain === 'all' || tx.chain === selectedChain
    return timeFilter && chainFilter
  })

  // Calculate analytics
  const totalVolume = filteredTransactions.reduce((sum, tx) => sum + tx.usdValue, 0)
  const totalTransactions = filteredTransactions.length
  const avgTransactionSize = totalVolume / totalTransactions || 0

  // Volume by token
  const volumeByToken = filteredTransactions.reduce((acc, tx) => {
    acc[tx.tokenSymbol] = (acc[tx.tokenSymbol] || 0) + tx.usdValue
    return acc
  }, {})

  // Volume by chain
  const volumeByChain = filteredTransactions.reduce((acc, tx) => {
    acc[tx.chain] = (acc[tx.chain] || 0) + tx.usdValue
    return acc
  }, {})

  // Top addresses by volume
  const addressVolume = filteredTransactions.reduce((acc, tx) => {
    acc[tx.fromAddress] = (acc[tx.fromAddress] || 0) + tx.usdValue
    return acc
  }, {})

  const topAddresses = Object.entries(addressVolume)
    .sort(([,a], [,b]) => b - a)
    .slice(0, 10)

  const exportData = () => {
    const data = {
      timeRange,
      selectedChain,
      summary: {
        totalVolume,
        totalTransactions,
        avgTransactionSize
      },
      volumeByToken,
      volumeByChain,
      topAddresses: topAddresses.map(([address, volume]) => ({ address, volume })),
      transactions: filteredTransactions
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cryptoflow-analytics-${timeRange}-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Analytics</h1>
          <p className="text-text-secondary">Deep dive into transaction patterns and market flows</p>
        </div>
        <button
          onClick={exportData}
          className="flex items-center space-x-2 px-4 py-2 bg-secondary text-black rounded-lg hover:bg-secondary/90 transition-colors"
        >
          <Download className="h-4 w-4" />
          <span>Export Data</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Time Range</label>
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-bg-surface border border-gray-700 rounded-lg text-text-primary"
          >
            {timeRanges.map(range => (
              <option key={range.value} value={range.value}>{range.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-2">Blockchain</label>
          <select
            value={selectedChain}
            onChange={(e) => setSelectedChain(e.target.value)}
            className="px-3 py-2 bg-bg-surface border border-gray-700 rounded-lg text-text-primary"
          >
            {chains.map(chain => (
              <option key={chain} value={chain}>
                {chain === 'all' ? 'All Chains' : chain.charAt(0).toUpperCase() + chain.slice(1)}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Volume</p>
              <p className="text-2xl font-bold text-text-primary">
                ${(totalVolume / 1000000).toFixed(2)}M
              </p>
            </div>
            <BarChart className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Transactions</p>
              <p className="text-2xl font-bold text-text-primary">
                {totalTransactions.toLocaleString()}
              </p>
            </div>
            <LineChart className="h-8 w-8 text-secondary" />
          </div>
        </div>
        <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Size</p>
              <p className="text-2xl font-bold text-text-primary">
                ${(avgTransactionSize / 1000).toFixed(1)}K
              </p>
            </div>
            <PieChart className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Volume by Token */}
        <ChartContainer title="Volume by Token">
          <div className="space-y-3">
            {Object.entries(volumeByToken)
              .sort(([,a], [,b]) => b - a)
              .slice(0, 8)
              .map(([token, volume]) => {
                const percentage = (volume / totalVolume) * 100
                return (
                  <div key={token} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">{token.charAt(0)}</span>
                      </div>
                      <span className="text-text-primary font-medium">{token}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      <span className="text-text-primary text-sm w-16 text-right">
                        ${(volume / 1000000).toFixed(1)}M
                      </span>
                    </div>
                  </div>
                )
              })}
          </div>
        </ChartContainer>

        {/* Volume by Chain */}
        <ChartContainer title="Volume by Chain">
          <div className="space-y-3">
            {Object.entries(volumeByChain)
              .sort(([,a], [,b]) => b - a)
              .map(([chain, volume]) => {
                const percentage = (volume / totalVolume) * 100
                return (
                  <div key={chain} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                        <span className="text-black text-xs font-bold">{chain.charAt(0).toUpperCase()}</span>
                      </div>
                      <span className="text-text-primary font-medium capitalize">{chain}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-gray-700 rounded-full h-2">
                        <div 
                          className="bg-secondary h-2 rounded-full"
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      <span className="text-text-primary text-sm w-16 text-right">
                        ${(volume / 1000000).toFixed(1)}M
                      </span>
                    </div>
                  </div>
                )
              })}
          </div>
        </ChartContainer>
      </div>

      {/* Top Addresses */}
      <ChartContainer title="Top Addresses by Volume">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-3 text-text-secondary font-medium">Address</th>
                <th className="text-right py-3 text-text-secondary font-medium">Volume</th>
                <th className="text-right py-3 text-text-secondary font-medium">% of Total</th>
              </tr>
            </thead>
            <tbody>
              {topAddresses.map(([address, volume], index) => (
                <tr key={address} className="border-b border-gray-800">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <span className="text-text-secondary text-sm">#{index + 1}</span>
                      <span className="text-text-primary font-mono text-sm">
                        {address.slice(0, 6)}...{address.slice(-4)}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-right text-text-primary font-medium">
                    ${(volume / 1000000).toFixed(2)}M
                  </td>
                  <td className="py-3 text-right text-text-secondary">
                    {((volume / totalVolume) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartContainer>

      {/* Detailed Transaction Table */}
      <ChartContainer title="Transaction Details">
        <TransactionTable variant="sortable" />
      </ChartContainer>
    </div>
  )
}