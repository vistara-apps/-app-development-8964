import React from 'react'

export default function ChartContainer({ 
  title, 
  subtitle, 
  children, 
  variant = 'default',
  className = '' 
}) {
  const baseClasses = 'chart-container'
  const variantClasses = {
    default: '',
    minimal: 'p-4'
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && (
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
          )}
          {subtitle && (
            <p className="text-sm text-text-secondary mt-1">{subtitle}</p>
          )}
        </div>
      )}
      {children}
    </div>
  )
}