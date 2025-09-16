import React, { useState } from 'react'
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function WatchlistManager() {
  const { watchlists, addWatchlist, updateWatchlist, deleteWatchlist } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingWatchlist, setEditingWatchlist] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    criteria: {
      minValue: '',
      tokens: [],
      categories: [],
      addresses: []
    },
    alertConfig: {
      enabled: true,
      threshold: ''
    }
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const watchlistData = {
      ...formData,
      criteria: {
        ...formData.criteria,
        minValue: parseFloat(formData.criteria.minValue) || 0,
        tokens: formData.criteria.tokens.filter(Boolean),
        categories: formData.criteria.categories.filter(Boolean),
        addresses: formData.criteria.addresses.filter(Boolean)
      },
      alertConfig: {
        ...formData.alertConfig,
        threshold: parseFloat(formData.alertConfig.threshold) || 0
      }
    }

    if (editingWatchlist) {
      updateWatchlist({ ...watchlistData, watchlistId: editingWatchlist.watchlistId })
    } else {
      addWatchlist(watchlistData)
    }

    resetForm()
  }

  const resetForm = () => {
    setFormData({
      name: '',
      criteria: {
        minValue: '',
        tokens: [],
        categories: [],
        addresses: []
      },
      alertConfig: {
        enabled: true,
        threshold: ''
      }
    })
    setShowForm(false)
    setEditingWatchlist(null)
  }

  const handleEdit = (watchlist) => {
    setEditingWatchlist(watchlist)
    setFormData({
      name: watchlist.name,
      criteria: {
        minValue: watchlist.criteria.minValue?.toString() || '',
        tokens: watchlist.criteria.tokens || [],
        categories: watchlist.criteria.categories || [],
        addresses: watchlist.criteria.addresses || []
      },
      alertConfig: {
        enabled: watchlist.alertConfig.enabled,
        threshold: watchlist.alertConfig.threshold?.toString() || ''
      }
    })
    setShowForm(true)
  }

  const toggleAlert = (watchlistId) => {
    const watchlist = watchlists.find(w => w.watchlistId === watchlistId)
    if (watchlist) {
      updateWatchlist({
        ...watchlist,
        alertConfig: {
          ...watchlist.alertConfig,
          enabled: !watchlist.alertConfig.enabled
        }
      })
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Watchlists</h2>
          <p className="text-text-secondary">Monitor specific addresses, tokens, and transaction patterns</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-accent text-black rounded-lg hover:bg-accent/90 transition-colors"
        >
          <Plus className="h-4 w-4" />
          <span>New Watchlist</span>
        </button>
      </div>

      {/* Watchlist Form */}
      {showForm && (
        <div className="bg-bg-surface border border-gray-700 rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-text-primary">
              {editingWatchlist ? 'Edit' : 'Create'} Watchlist
            </h3>
            <button
              onClick={resetForm}
              className="text-text-secondary hover:text-text-primary"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Watchlist Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="e.g., Large ETH Transfers"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Minimum Value (USD)
                </label>
                <input
                  type="number"
                  value={formData.criteria.minValue}
                  onChange={(e) => setFormData({
                    ...formData,
                    criteria: { ...formData.criteria, minValue: e.target.value }
                  })}
                  className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="100000"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-primary mb-2">
                  Alert Threshold (USD)
                </label>
                <input
                  type="number"
                  value={formData.alertConfig.threshold}
                  onChange={(e) => setFormData({
                    ...formData,
                    alertConfig: { ...formData.alertConfig, threshold: e.target.value }
                  })}
                  className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="1000000"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Tokens (comma-separated)
              </label>
              <input
                type="text"
                value={formData.criteria.tokens.join(', ')}
                onChange={(e) => setFormData({
                  ...formData,
                  criteria: { 
                    ...formData.criteria, 
                    tokens: e.target.value.split(',').map(t => t.trim()) 
                  }
                })}
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="ETH, USDC, WBTC"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Categories (comma-separated)
              </label>
              <input
                type="text"
                value={formData.criteria.categories.join(', ')}
                onChange={(e) => setFormData({
                  ...formData,
                  criteria: { 
                    ...formData.criteria, 
                    categories: e.target.value.split(',').map(c => c.trim()) 
                  }
                })}
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="DeFi, Exchange, Whale"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="alertEnabled"
                checked={formData.alertConfig.enabled}
                onChange={(e) => setFormData({
                  ...formData,
                  alertConfig: { ...formData.alertConfig, enabled: e.target.checked }
                })}
                className="mr-2"
              />
              <label htmlFor="alertEnabled" className="text-sm text-text-primary">
                Enable alerts for this watchlist
              </label>
            </div>

            <div className="flex space-x-3">
              <button
                type="submit"
                className="flex-1 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                {editingWatchlist ? 'Update' : 'Create'} Watchlist
              </button>
              <button
                type="button"
                onClick={resetForm}
                className="flex-1 py-2 bg-gray-700 text-text-primary rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Watchlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {watchlists.map((watchlist) => (
          <div key={watchlist.watchlistId} className="bg-bg-surface border border-gray-700 rounded-lg p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-text-primary">{watchlist.name}</h3>
              <div className="flex space-x-2">
                <button
                  onClick={() => toggleAlert(watchlist.watchlistId)}
                  className={`p-1 rounded ${watchlist.alertConfig.enabled ? 'text-secondary' : 'text-text-secondary'}`}
                >
                  {watchlist.alertConfig.enabled ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                </button>
                <button
                  onClick={() => handleEdit(watchlist)}
                  className="p-1 text-text-secondary hover:text-accent"
                >
                  <Edit className="h-4 w-4" />
                </button>
                <button
                  onClick={() => deleteWatchlist(watchlist.watchlistId)}
                  className="p-1 text-text-secondary hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              {watchlist.criteria.minValue > 0 && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Min Value:</span>
                  <span className="text-text-primary">${watchlist.criteria.minValue.toLocaleString()}</span>
                </div>
              )}
              
              {watchlist.criteria.tokens && watchlist.criteria.tokens.length > 0 && (
                <div>
                  <span className="text-text-secondary">Tokens:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {watchlist.criteria.tokens.map(token => (
                      <span key={token} className="px-2 py-1 bg-primary/20 text-primary text-xs rounded">
                        {token}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {watchlist.alertConfig.enabled && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Alert Threshold:</span>
                  <span className="text-secondary">${watchlist.alertConfig.threshold.toLocaleString()}</span>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className={`alert-badge ${watchlist.alertConfig.enabled ? 'alert-info' : 'alert-warning'}`}>
                {watchlist.alertConfig.enabled ? 'Active' : 'Inactive'}
              </div>
            </div>
          </div>
        ))}
      </div>

      {watchlists.length === 0 && !showForm && (
        <div className="text-center py-12">
          <div className="text-text-secondary mb-4">
            <Eye className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No watchlists created yet</p>
            <p className="text-sm">Create your first watchlist to start monitoring specific activities</p>
          </div>
        </div>
      )}
    </div>
  )
}