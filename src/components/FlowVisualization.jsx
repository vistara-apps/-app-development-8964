import React, { useEffect, useRef, useState } from 'react'
import { useApp } from '../context/AppContext'

export default function FlowVisualization() {
  const { flowData } = useApp()
  const svgRef = useRef()
  const [selectedNode, setSelectedNode] = useState(null)

  const nodeColors = {
    exchange: '#3B82F6', // blue
    defi: '#10B981', // green  
    whale: '#F59E0B', // amber
    nft: '#8B5CF6', // purple
    bridge: '#EF4444' // red
  }

  useEffect(() => {
    if (!flowData.nodes || !svgRef.current) return

    const svg = svgRef.current
    const width = 800
    const height = 400
    
    // Clear previous content
    svg.innerHTML = ''

    // Create nodes
    const nodeRadius = 40
    const nodes = flowData.nodes.map((node, i) => ({
      ...node,
      x: 150 + (i * 140),
      y: height / 2,
      radius: Math.max(20, Math.min(50, node.value / 2000000))
    }))

    // Draw connections
    flowData.links.forEach(link => {
      const sourceNode = nodes.find(n => n.id === link.source)
      const targetNode = nodes.find(n => n.id === link.target)
      
      if (sourceNode && targetNode) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line')
        line.setAttribute('x1', sourceNode.x)
        line.setAttribute('y1', sourceNode.y)
        line.setAttribute('x2', targetNode.x)
        line.setAttribute('y2', targetNode.y)
        line.setAttribute('stroke', link.flow === 'in' ? '#10B981' : '#EF4444')
        line.setAttribute('stroke-width', Math.max(1, link.value / 5000000))
        line.setAttribute('opacity', '0.6')
        svg.appendChild(line)
      }
    })

    // Draw nodes
    nodes.forEach(node => {
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
      circle.setAttribute('cx', node.x)
      circle.setAttribute('cy', node.y)
      circle.setAttribute('r', node.radius)
      circle.setAttribute('fill', nodeColors[node.type] || '#6B7280')
      circle.setAttribute('stroke', '#374151')
      circle.setAttribute('stroke-width', '2')
      circle.setAttribute('cursor', 'pointer')
      circle.classList.add('flow-node')
      
      circle.addEventListener('click', () => setSelectedNode(node))
      circle.addEventListener('mouseover', () => {
        circle.setAttribute('stroke', '#F59E0B')
        circle.setAttribute('stroke-width', '3')
      })
      circle.addEventListener('mouseout', () => {
        circle.setAttribute('stroke', '#374151')
        circle.setAttribute('stroke-width', '2')
      })
      
      svg.appendChild(circle)

      // Add labels
      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
      text.setAttribute('x', node.x)
      text.setAttribute('y', node.y + node.radius + 20)
      text.setAttribute('text-anchor', 'middle')
      text.setAttribute('fill', '#D1D5DB')
      text.setAttribute('font-size', '12')
      text.textContent = node.label
      svg.appendChild(text)
    })

  }, [flowData])

  return (
    <div className="w-full">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Capital Flow Network</h3>
          <p className="text-sm text-text-secondary">Real-time visualization of capital movements</p>
        </div>
        <div className="flex space-x-4 text-xs">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-secondary rounded-full"></div>
            <span className="text-text-secondary">Inflow</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-text-secondary">Outflow</span>
          </div>
        </div>
      </div>

      <div className="relative bg-bg border border-gray-700 rounded-lg p-4 overflow-x-auto">
        <svg
          ref={svgRef}
          width="100%"
          height="400"
          viewBox="0 0 800 400"
          className="w-full"
        />
      </div>

      {selectedNode && (
        <div className="mt-4 p-4 bg-bg-surface border border-gray-700 rounded-lg">
          <h4 className="font-medium text-text-primary">{selectedNode.label}</h4>
          <div className="grid grid-cols-2 gap-4 mt-2 text-sm">
            <div>
              <span className="text-text-secondary">Total Value:</span>
              <span className="text-text-primary ml-2">
                ${(selectedNode.value / 1000000).toFixed(1)}M
              </span>
            </div>
            <div>
              <span className="text-text-secondary">Type:</span>
              <span className="text-text-primary ml-2 capitalize">{selectedNode.type}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}