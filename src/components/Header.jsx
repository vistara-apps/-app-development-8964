import React, { useState } from 'react'
import { Menu, Bell, Search, ChevronDown } from 'lucide-react'

export default function Header({ onMenuClick, alerts, user }) {
  const [showNotifications, setShowNotifications] = useState(false)
  const recentAlerts = alerts.slice(0, 5)

  return (
    <header className="bg-bg-surface border-b border-gray-800 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <button
        type="button"
        className="lg:hidden p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-800"
        onClick={onMenuClick}
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-lg mx-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
          <input
            type="text"
            placeholder="Search addresses, transactions..."
            className="w-full pl-10 pr-4 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-gray-800 relative"
          >
            <Bell className="h-5 w-5" />
            {alerts.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {alerts.length > 9 ? '9+' : alerts.length}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-bg-surface border border-gray-700 rounded-lg shadow-modal z-50">
              <div className="p-4 border-b border-gray-700">
                <h3 className="text-sm font-medium text-text-primary">Notifications</h3>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {recentAlerts.length > 0 ? (
                  recentAlerts.map((alert) => (
                    <div key={alert.id} className="p-4 border-b border-gray-800 last:border-b-0">
                      <div className={`alert-badge alert-${alert.severity} mb-2`}>
                        {alert.severity}
                      </div>
                      <p className="text-sm text-text-primary">{alert.message}</p>
                      <p className="text-xs text-text-secondary mt-1">
                        {alert.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <div className="p-4 text-center text-text-secondary">
                    No new notifications
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="flex items-center space-x-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-primary">{user.email}</p>
            <p className="text-xs text-text-secondary">{user.subscriptionTier} Plan</p>
          </div>
          <div className="h-8 w-8 bg-accent rounded-full flex items-center justify-center">
            <span className="text-black font-medium text-sm">
              {user.email.charAt(0).toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </header>
  )
}