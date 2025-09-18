import React from 'react'
import MotionBackground from './MotionBackground'

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16 overflow-hidden">
      {/* Motion Background */}
      <MotionBackground intensity={0.8} />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Create Interactive
            <span className="block text-yellow-300">FlipBooks</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
            Transform your content into engaging, interactive flipbooks with smooth animations 
            and beautiful page transitions.
          </p>
          
          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200 shadow-lg">
              Start Creating
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-blue-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition-colors duration-200">
              View Examples
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
