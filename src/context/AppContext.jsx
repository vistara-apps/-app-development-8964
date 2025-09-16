import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { generateMockData, generateMockTransactions, generateMockAnomalies } from '../utils/mockData'

const AppContext = createContext()

const initialState = {
  user: {
    userId: 'user-1',
    email: 'trader@example.com',
    subscriptionTier: 'Pro',
    watchlistIds: ['watchlist-1', 'watchlist-2']
  },
  watchlists: [
    {
      watchlistId: 'watchlist-1',
      userId: 'user-1',
      name: 'Large ETH Transfers',
      criteria: { minValue: 1000000, tokens: ['ETH'] },
      alertConfig: { enabled: true, threshold: 5000000 }
    },
    {
      watchlistId: 'watchlist-2',
      userId: 'user-1',
      name: 'DeFi Protocol Activity',
      criteria: { categories: ['DeFi'], minValue: 100000 },
      alertConfig: { enabled: true, threshold: 1000000 }
    }
  ],
  transactions: [],
  anomalies: [],
  flowData: [],
  alerts: [],
  isLoading: false
}

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload }
    case 'SET_TRANSACTIONS':
      return { ...state, transactions: action.payload }
    case 'ADD_TRANSACTION':
      return { 
        ...state, 
        transactions: [action.payload, ...state.transactions].slice(0, 1000) 
      }
    case 'SET_ANOMALIES':
      return { ...state, anomalies: action.payload }
    case 'SET_FLOW_DATA':
      return { ...state, flowData: action.payload }
    case 'ADD_WATCHLIST':
      return { 
        ...state, 
        watchlists: [...state.watchlists, action.payload] 
      }
    case 'UPDATE_WATCHLIST':
      return {
        ...state,
        watchlists: state.watchlists.map(w => 
          w.watchlistId === action.payload.watchlistId ? action.payload : w
        )
      }
    case 'DELETE_WATCHLIST':
      return {
        ...state,
        watchlists: state.watchlists.filter(w => w.watchlistId !== action.payload)
      }
    case 'ADD_ALERT':
      return {
        ...state,
        alerts: [action.payload, ...state.alerts].slice(0, 50)
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    // Initialize with mock data
    const mockData = generateMockData()
    dispatch({ type: 'SET_TRANSACTIONS', payload: mockData.transactions })
    dispatch({ type: 'SET_ANOMALIES', payload: mockData.anomalies })
    dispatch({ type: 'SET_FLOW_DATA', payload: mockData.flowData })

    // Simulate real-time data updates
    const interval = setInterval(() => {
      const newTransaction = generateMockTransactions(1)[0]
      dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction })

      // Check for anomalies
      if (Math.random() < 0.1) { // 10% chance
        const anomaly = generateMockAnomalies(1)[0]
        dispatch({ type: 'ADD_ALERT', payload: {
          id: Date.now(),
          type: 'anomaly',
          message: `Anomaly detected: ${anomaly.type}`,
          severity: anomaly.severity,
          timestamp: new Date(),
          data: anomaly
        }})
      }

      // Check watchlist alerts
      state.watchlists.forEach(watchlist => {
        if (watchlist.alertConfig.enabled && 
            newTransaction.value > watchlist.alertConfig.threshold) {
          dispatch({ type: 'ADD_ALERT', payload: {
            id: Date.now() + Math.random(),
            type: 'watchlist',
            message: `Watchlist alert: ${watchlist.name}`,
            severity: 'warning',
            timestamp: new Date(),
            data: { watchlist, transaction: newTransaction }
          }})
        }
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const addWatchlist = (watchlist) => {
    const newWatchlist = {
      ...watchlist,
      watchlistId: `watchlist-${Date.now()}`,
      userId: state.user.userId
    }
    dispatch({ type: 'ADD_WATCHLIST', payload: newWatchlist })
  }

  const updateWatchlist = (watchlist) => {
    dispatch({ type: 'UPDATE_WATCHLIST', payload: watchlist })
  }

  const deleteWatchlist = (watchlistId) => {
    dispatch({ type: 'DELETE_WATCHLIST', payload: watchlistId })
  }

  const value = {
    ...state,
    addWatchlist,
    updateWatchlist,
    deleteWatchlist,
    dispatch
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}