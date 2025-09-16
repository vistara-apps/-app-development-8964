import React from 'react'
import { TrendingUp, TrendingDown, Activity, AlertTriangle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ChartContainer from '../components/ChartContainer'
import FlowVisualization from '../components/FlowVisualization'
import TransactionTable from '../components/TransactionTable'

export default function Dashboard() {
  const { transactions, anomalies, alerts } = useApp()

  // Calculate metrics
  const last24hTransactions = transactions.filter(
    tx => new Date(tx.timestamp) > new Date(Date.now() - 24 * 60 * 60 * 1000)
  )
  
  const totalVolume = last24hTransactions.reduce((sum, tx) => sum + tx.usdValue, 0)
  const avgTransactionSize = totalVolume / last24hTransactions.length || 0
  const largeTransactions = last24hTransactions.filter(tx => tx.usdValue > 1000000).length
  const recentAnomalies = anomalies.filter(
    anomaly => new Date(anomaly.timestamp) > new Date(Date.now() - 60 * 60 * 1000)
  ).length

  const stats = [
    {
      name: '24h Volume',
      value: `$${(totalVolume / 1000000).toFixed(1)}M`,
      change: '+12.5%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      name: 'Avg Transaction',
      value: `$${(avgTransactionSize / 1000).toFixed(1)}K`,
      change: '-3.2%',
      trend: 'down',
      icon: Activity
    },
    {
      name: 'Large Transfers',
      value: largeTransactions.toString(),
      change: '+45.8%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      name: 'Anomalies (1h)',
      value: recentAnomalies.toString(),
      change: '+8',
      trend: 'up',
      icon: AlertTriangle
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary">Real-time insights into crypto capital movements</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className="bg-bg-surface border border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-text-secondary text-sm font-medium">{stat.name}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${
                  stat.trend === 'up' ? 'bg-secondary/20' : 'bg-red-500/20'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    stat.trend === 'up' ? 'text-secondary' : 'text-red-400'
                  }`} />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <span className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-secondary' : 'text-red-400'
                }`}>
                  {stat.change}
                </span>
                <span className="text-text-secondary text-sm ml-2">vs last 24h</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Flow Visualization */}
      <ChartContainer 
        title="Capital Flow Network"
        subtitle="Visualize real-time capital movements across protocols"
      >
        <FlowVisualization />
      </ChartContainer>

      {/* Recent Alerts */}
      {alerts.length > 0 && (
        <ChartContainer title="Recent Alerts">
          <div className="space-y-3">
            {alerts.slice(0, 5).map((alert) => (
              <div 
                key={alert.id} 
                className="flex items-center justify-between p-3 bg-bg border border-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div className={`alert-badge alert-${alert.severity}`}>
                    {alert.severity}
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">{alert.message}</p>
                    <p className="text-text-secondary text-xs">
                      {alert.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <AlertTriangle className="h-4 w-4 text-accent" />
              </div>
            ))}
          </div>
        </ChartContainer>
      )}

      {/* Recent Transactions */}
      <ChartContainer 
        title="Recent Transactions"
        subtitle="Latest high-value transactions across monitored chains"
      >
        <TransactionTable variant="filterable" />
      </ChartContainer>

      {/* Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer title="Anomaly Detection">
          <div className="space-y-3">
            {anomalies.slice(0, 8).map((anomaly) => (
              <div key={anomaly.id} className="flex items-center justify-between p-3 bg-bg border border-gray-700 rounded-lg">
                <div>
                  <div className={`alert-badge alert-${anomaly.severity} mb-1`}>
                    {anomaly.type.replace('_', ' ')}
                  </div>
                  <p className="text-text-primary text-sm">{anomaly.description}</p>
                  <p className="text-text-secondary text-xs">
                    Confidence: {(anomaly.confidence * 100).toFixed(0)}%
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-text-primary text-sm font-medium">
                    ${(anomaly.volume / 1000000).toFixed(1)}M
                  </p>
                  <p className="text-text-secondary text-xs">
                    {anomaly.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ChartContainer>

        <ChartContainer title="Top Movers">
          <div className="space-y-3">
            {['ETH', 'USDC', 'WBTC', 'UNI', 'AAVE'].map((token, index) => {
              const volume = Math.random() * 50000000
              const change = (Math.random() - 0.5) * 20
              return (
                <div key={token} className="flex items-center justify-between p-3 bg-bg border border-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{token.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-text-primary font-medium">{token}</p>
                      <p className="text-text-secondary text-xs">24h Volume</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-text-primary font-medium">
                      ${(volume / 1000000).toFixed(1)}M
                    </p>
                    <p className={`text-xs ${change >= 0 ? 'text-secondary' : 'text-red-400'}`}>
                      {change >= 0 ? '+' : ''}{change.toFixed(1)}%
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </ChartContainer>
      </div>
    </div>
  )
}