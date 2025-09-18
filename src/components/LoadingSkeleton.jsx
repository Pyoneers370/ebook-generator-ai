import React from 'react'
import { motion } from 'framer-motion'

/**
 * LoadingSkeleton Component
 * 
 * Provides skeleton loading states for various content types
 * 
 * @param {Object} props - Component props
 * @param {string} [props.type='text'] - Skeleton type: 'text', 'image', 'button', 'card'
 * @param {number} [props.lines=3] - Number of text lines (for text type)
 * @param {string} [props.className] - Additional CSS classes
 * @param {boolean} [props.animated=true] - Whether to show animation
 */
const LoadingSkeleton = ({ 
  type = 'text', 
  lines = 3, 
  className = '', 
  animated = true 
}) => {
  const baseClasses = `bg-gray-200 rounded ${animated ? 'animate-pulse' : ''}`

  const renderSkeleton = () => {
    switch (type) {
      case 'text':
        return (
          <div className={`space-y-2 ${className}`}>
            {Array.from({ length: lines }).map((_, index) => (
              <div
                key={index}
                className={`h-4 ${baseClasses} ${
                  index === lines - 1 ? 'w-3/4' : 'w-full'
                }`}
              />
            ))}
          </div>
        )

      case 'image':
        return (
          <div className={`w-full h-48 ${baseClasses} ${className}`} />
        )

      case 'button':
        return (
          <div className={`h-10 w-24 ${baseClasses} ${className}`} />
        )

      case 'card':
        return (
          <div className={`p-4 space-y-3 ${className}`}>
            <div className={`h-6 w-3/4 ${baseClasses}`} />
            <div className={`h-4 w-full ${baseClasses}`} />
            <div className={`h-4 w-5/6 ${baseClasses}`} />
            <div className={`h-4 w-2/3 ${baseClasses}`} />
          </div>
        )

      case 'flipbook':
        return (
          <div className={`space-y-4 ${className}`}>
            {/* Flipbook skeleton */}
            <div className="flex justify-center">
              <div className={`w-80 h-96 ${baseClasses} rounded-lg`} />
            </div>
            {/* Controls skeleton */}
            <div className="flex justify-between items-center px-4">
              <div className={`h-8 w-20 ${baseClasses}`} />
              <div className="flex space-x-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className={`w-2 h-2 ${baseClasses} rounded-full`} />
                ))}
              </div>
              <div className={`h-8 w-16 ${baseClasses}`} />
            </div>
          </div>
        )

      default:
        return <div className={`h-4 w-full ${baseClasses} ${className}`} />
    }
  }

  return renderSkeleton()
}

export default LoadingSkeleton
