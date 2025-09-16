import React from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp } from 'lucide-react'

export default function Sidebar({ navigation, currentPath }) {
  return (
    <div className="flex h-full flex-col bg-bg-surface border-r border-gray-800">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-gray-800">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-accent rounded-lg">
            <TrendingUp className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary">CryptoFlow</h1>
            <p className="text-xs text-text-secondary">Insights</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigation.map((item) => {
          const isActive = currentPath === item.href
          return (
            <Link
              key={item.name}
              to={item.href}
              className={`flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                isActive
                  ? 'bg-accent text-black'
                  : 'text-text-secondary hover:bg-gray-800 hover:text-text-primary'
              }`}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      {/* Subscription tier */}
      <div className="p-4 border-t border-gray-800">
        <div className="px-4 py-3 bg-primary/10 rounded-lg border border-primary/20">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-primary">Pro Plan</span>
            <span className="text-xs text-text-secondary">Active</span>
          </div>
          <p className="text-xs text-text-secondary mt-1">
            Advanced analytics & alerts
          </p>
        </div>
      </div>
    </div>
  )
}