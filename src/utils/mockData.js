export function generateMockTransactions(count = 100) {
  const tokens = ['ETH', 'USDC', 'WBTC', 'UNI', 'AAVE', 'LINK', 'USDT', 'DAI']
  const chains = ['ethereum', 'polygon', 'arbitrum', 'base']
  const addressTypes = ['exchange', 'whale', 'defi', 'nft', 'normal']
  
  const exchanges = ['0x28C6c06298d514Db089934071355E5743bf21d60', '0xdFd5293D8e347dFe59E90eFd55b2956a1343963d']
  const whales = ['0x47ac0Fb4F2D84898e4D9E7b4DaB3C24507a6D503', '0x8eb8a3b98659cce290b9e7a5b89f4e5f7f4e5c1c']
  const defiProtocols = ['0x7d2768dE32b0b80b7a3454c06BdAc94A69DDc7A9', '0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed']

  return Array.from({ length: count }, (_, i) => {
    const chain = chains[Math.floor(Math.random() * chains.length)]
    const token = tokens[Math.floor(Math.random() * tokens.length)]
    const value = Math.random() * 10000000 // Up to 10M
    const fromType = addressTypes[Math.floor(Math.random() * addressTypes.length)]
    const toType = addressTypes[Math.floor(Math.random() * addressTypes.length)]
    
    let fromAddress, toAddress
    
    switch (fromType) {
      case 'exchange': fromAddress = exchanges[Math.floor(Math.random() * exchanges.length)]; break
      case 'whale': fromAddress = whales[Math.floor(Math.random() * whales.length)]; break
      case 'defi': fromAddress = defiProtocols[Math.floor(Math.random() * defiProtocols.length)]; break
      default: fromAddress = `0x${Math.random().toString(16).substr(2, 40)}`
    }
    
    switch (toType) {
      case 'exchange': toAddress = exchanges[Math.floor(Math.random() * exchanges.length)]; break
      case 'whale': toAddress = whales[Math.floor(Math.random() * whales.length)]; break
      case 'defi': toAddress = defiProtocols[Math.floor(Math.random() * defiProtocols.length)]; break
      default: toAddress = `0x${Math.random().toString(16).substr(2, 40)}`
    }

    return {
      txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      blockNumber: 18000000 + i,
      timestamp: new Date(Date.now() - Math.random() * 86400000), // Last 24 hours
      fromAddress,
      toAddress,
      value,
      tokenName: token === 'ETH' ? 'Ethereum' : `${token} Token`,
      tokenSymbol: token,
      tokenDecimal: token === 'USDC' || token === 'USDT' ? 6 : 18,
      chain,
      fromType,
      toType,
      usdValue: value * (token === 'ETH' ? 2000 : token === 'WBTC' ? 35000 : 1)
    }
  })
}

export function generateMockAnomalies(count = 10) {
  const types = ['wash_trading', 'unusual_volume', 'large_transfer', 'rapid_sequence', 'price_manipulation']
  const severities = ['low', 'medium', 'high', 'critical']
  
  return Array.from({ length: count }, () => ({
    id: `anomaly-${Date.now()}-${Math.random()}`,
    type: types[Math.floor(Math.random() * types.length)],
    severity: severities[Math.floor(Math.random() * severities.length)],
    timestamp: new Date(Date.now() - Math.random() * 3600000), // Last hour
    description: 'Unusual trading pattern detected',
    confidence: 0.7 + Math.random() * 0.3,
    relatedAddresses: [`0x${Math.random().toString(16).substr(2, 40)}`],
    volume: Math.random() * 50000000
  }))
}

export function generateFlowData() {
  const nodes = [
    { id: 'exchanges', label: 'Exchanges', type: 'exchange', value: 150000000 },
    { id: 'defi', label: 'DeFi Protocols', type: 'defi', value: 85000000 },
    { id: 'whales', label: 'Whale Wallets', type: 'whale', value: 45000000 },
    { id: 'nft', label: 'NFT Marketplaces', type: 'nft', value: 12000000 },
    { id: 'bridges', label: 'Cross-chain Bridges', type: 'bridge', value: 25000000 }
  ]
  
  const links = [
    { source: 'exchanges', target: 'defi', value: 25000000, flow: 'in' },
    { source: 'exchanges', target: 'whales', value: 15000000, flow: 'out' },
    { source: 'whales', target: 'defi', value: 8000000, flow: 'in' },
    { source: 'defi', target: 'exchanges', value: 12000000, flow: 'out' },
    { source: 'exchanges', target: 'nft', value: 3000000, flow: 'in' },
    { source: 'bridges', target: 'exchanges', value: 18000000, flow: 'in' },
    { source: 'exchanges', target: 'bridges', value: 22000000, flow: 'out' }
  ]
  
  return { nodes, links }
}

export function generateMockData() {
  return {
    transactions: generateMockTransactions(500),
    anomalies: generateMockAnomalies(15),
    flowData: generateFlowData()
  }
}