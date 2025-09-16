import React, { useState } from 'react'
import { ExternalLink, ArrowUpRight, ArrowDownLeft } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function TransactionTable({ variant = 'basic' }) {
  const { transactions } = useApp()
  const [sortBy, setSortBy] = useState('timestamp')
  const [sortOrder, setSortOrder] = useState('desc')
  const [filterChain, setFilterChain] = useState('all')

  const filteredTransactions = transactions
    .filter(tx => filterChain === 'all' || tx.chain === filterChain)
    .sort((a, b) => {
      if (sortBy === 'timestamp') {
        return sortOrder === 'desc' 
          ? new Date(b.timestamp) - new Date(a.timestamp)
          : new Date(a.timestamp) - new Date(b.timestamp)
      }
      if (sortBy === 'value') {
        return sortOrder === 'desc' ? b.usdValue - a.usdValue : a.usdValue - b.usdValue
      }
      return 0
    })
    .slice(0, 50)

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')
    } else {
      setSortBy(field)
      setSortOrder('desc')
    }
  }

  const formatAddress = (address) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  const formatValue = (value) => {
    if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`
    if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`
    return `$${value.toFixed(2)}`
  }

  const getTypeColor = (type) => {
    const colors = {
      exchange: 'bg-blue-900/20 text-blue-400',
      whale: 'bg-amber-900/20 text-amber-400',
      defi: 'bg-green-900/20 text-green-400',
      nft: 'bg-purple-900/20 text-purple-400',
      normal: 'bg-gray-900/20 text-gray-400'
    }
    return colors[type] || colors.normal
  }

  const isSortable = variant === 'sortable' || variant === 'filterable'
  const isFilterable = variant === 'filterable'

  return (
    <div className="w-full">
      {isFilterable && (
        <div className="mb-4 flex flex-wrap gap-2">
          <select
            value={filterChain}
            onChange={(e) => setFilterChain(e.target.value)}
            className="px-3 py-2 bg-bg-surface border border-gray-700 rounded-lg text-text-primary text-sm"
          >
            <option value="all">All Chains</option>
            <option value="ethereum">Ethereum</option>
            <option value="polygon">Polygon</option>
            <option value="arbitrum">Arbitrum</option>
            <option value="base">Base</option>
          </select>
        </div>
      )}

      <div className="overflow-x-auto bg-bg-surface rounded-lg border border-gray-700">
        <table className="w-full">
          <thead className="bg-gray-800/50">
            <tr>
              <th 
                className={`px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider ${isSortable ? 'cursor-pointer hover:text-text-primary' : ''}`}
                onClick={() => isSortable && handleSort('timestamp')}
              >
                Time {isSortable && sortBy === 'timestamp' && (sortOrder === 'desc' ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                From
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                To
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Token
              </th>
              <th 
                className={`px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider ${isSortable ? 'cursor-pointer hover:text-text-primary' : ''}`}
                onClick={() => isSortable && handleSort('value')}
              >
                Value {isSortable && sortBy === 'value' && (sortOrder === 'desc' ? '↓' : '↑')}
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Chain
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {filteredTransactions.map((tx) => (
              <tr key={tx.txHash} className="hover:bg-gray-800/30 transition-colors">
                <td className="px-4 py-3 text-sm text-text-primary">
                  {new Date(tx.timestamp).toLocaleTimeString()}
                </td>
                <td className="px-4 py-3">
                  <div>
                    <span className="text-sm text-text-primary font-mono">
                      {formatAddress(tx.fromAddress)}
                    </span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${getTypeColor(tx.fromType)}`}>
                      {tx.fromType}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <span className="text-sm text-text-primary font-mono">
                      {formatAddress(tx.toAddress)}
                    </span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${getTypeColor(tx.toType)}`}>
                      {tx.toType}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-sm font-medium text-text-primary">
                    {tx.tokenSymbol}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <span className="text-sm font-medium text-text-primary">
                      {formatValue(tx.usdValue)}
                    </span>
                    <div className="text-xs text-text-secondary">
                      {tx.value.toFixed(2)} {tx.tokenSymbol}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded capitalize">
                    {tx.chain}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button className="p-1 text-text-secondary hover:text-accent transition-colors">
                    <ExternalLink className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}