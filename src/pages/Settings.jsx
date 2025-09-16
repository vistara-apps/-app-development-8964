import React, { useState } from 'react'
import { Bell, Shield, Download, Upload, Key, Trash2 } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Settings() {
  const { user } = useApp()
  const [notifications, setNotifications] = useState({
    anomalies: true,
    watchlists: true,
    largeTransfers: true,
    email: true,
    browser: true
  })

  const [apiAccess, setApiAccess] = useState({
    enabled: true,
    rateLimit: 1000,
    keys: [
      { id: '1', name: 'Production API', key: 'cfp_live_abc123...', created: '2024-01-15', lastUsed: '2024-01-20' },
      { id: '2', name: 'Development', key: 'cfp_test_def456...', created: '2024-01-10', lastUsed: '2024-01-19' }
    ]
  })

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const generateApiKey = () => {
    const newKey = {
      id: Date.now().toString(),
      name: `API Key ${apiAccess.keys.length + 1}`,
      key: `cfp_${Math.random().toString(36).substr(2, 20)}...`,
      created: new Date().toISOString().split('T')[0],
      lastUsed: 'Never'
    }
    setApiAccess(prev => ({ ...prev, keys: [...prev.keys, newKey] }))
  }

  const revokeApiKey = (keyId) => {
    setApiAccess(prev => ({
      ...prev,
      keys: prev.keys.filter(key => key.id !== keyId)
    }))
  }

  const exportSettings = () => {
    const settings = {
      user,
      notifications,
      apiAccess: { ...apiAccess, keys: apiAccess.keys.map(k => ({ ...k, key: '[REDACTED]' })) }
    }
    const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `cryptoflow-settings-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Settings</h1>
        <p className="text-text-secondary">Manage your account preferences and API access</p>
      </div>

      {/* Account Information */}
      <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Account Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Subscription</label>
            <div className="flex items-center space-x-3">
              <span className="px-3 py-2 bg-primary/20 text-primary rounded-lg font-medium">
                {user.subscriptionTier} Plan
              </span>
              <button className="text-accent hover:text-accent/80 text-sm">
                Upgrade
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Bell className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">Notification Preferences</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-text-primary font-medium">Anomaly Alerts</h3>
              <p className="text-text-secondary text-sm">Get notified when unusual patterns are detected</p>
            </div>
            <button
              onClick={() => handleNotificationChange('anomalies')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.anomalies ? 'bg-primary' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.anomalies ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-text-primary font-medium">Watchlist Alerts</h3>
              <p className="text-text-secondary text-sm">Notifications for watchlist triggers</p>
            </div>
            <button
              onClick={() => handleNotificationChange('watchlists')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.watchlists ? 'bg-primary' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.watchlists ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-text-primary font-medium">Large Transfers</h3>
              <p className="text-text-secondary text-sm">Alerts for high-value transactions</p>
            </div>
            <button
              onClick={() => handleNotificationChange('largeTransfers')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                notifications.largeTransfers ? 'bg-primary' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  notifications.largeTransfers ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-text-primary font-medium mb-3">Delivery Methods</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Email Notifications</span>
                <button
                  onClick={() => handleNotificationChange('email')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.email ? 'bg-primary' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.email ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">Browser Notifications</span>
                <button
                  onClick={() => handleNotificationChange('browser')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.browser ? 'bg-primary' : 'bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.browser ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* API Access */}
      <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Key className="h-5 w-5 text-accent" />
            <h2 className="text-xl font-semibold text-text-primary">API Access</h2>
          </div>
          <button
            onClick={generateApiKey}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            Generate API Key
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-secondary">API Access</span>
            <button
              onClick={() => setApiAccess(prev => ({ ...prev, enabled: !prev.enabled }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                apiAccess.enabled ? 'bg-primary' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  apiAccess.enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          <p className="text-text-secondary text-sm">
            Rate Limit: {apiAccess.rateLimit} requests per hour
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-text-primary font-medium">API Keys</h3>
          {apiAccess.keys.map((key) => (
            <div key={key.id} className="flex items-center justify-between p-3 bg-bg border border-gray-700 rounded-lg">
              <div>
                <h4 className="text-text-primary font-medium">{key.name}</h4>
                <p className="text-text-secondary text-sm font-mono">{key.key}</p>
                <div className="flex space-x-4 text-xs text-text-secondary mt-1">
                  <span>Created: {key.created}</span>
                  <span>Last used: {key.lastUsed}</span>
                </div>
              </div>
              <button
                onClick={() => revokeApiKey(key.id)}
                className="p-2 text-text-secondary hover:text-red-400 transition-colors"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Shield className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-semibold text-text-primary">Data Management</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-text-primary font-medium">Export Settings</h3>
              <p className="text-text-secondary text-sm">Download your account settings and configuration</p>
            </div>
            <button
              onClick={exportSettings}
              className="flex items-center space-x-2 px-3 py-2 bg-secondary text-black rounded-lg hover:bg-secondary/90 transition-colors"
            >
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-text-primary font-medium">Import Settings</h3>
              <p className="text-text-secondary text-sm">Restore settings from a backup file</p>
            </div>
            <button className="flex items-center space-x-2 px-3 py-2 bg-gray-700 text-text-primary rounded-lg hover:bg-gray-600 transition-colors">
              <Upload className="h-4 w-4" />
              <span>Import</span>
            </button>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-text-primary font-medium text-red-400">Delete Account</h3>
                <p className="text-text-secondary text-sm">Permanently delete your account and all data</p>
              </div>
              <button className="px-3 py-2 bg-red-900/20 text-red-400 border border-red-800 rounded-lg hover:bg-red-900/30 transition-colors">
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}