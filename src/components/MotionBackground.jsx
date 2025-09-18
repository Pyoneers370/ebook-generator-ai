import React from 'react'
import { motion } from 'framer-motion'

const MotionBackground = ({ intensity = 1 }) => {
  // SVG Book Icon Component
  const BookIcon = ({ delay = 0, duration = 20, scale = 1, rotation = 0 }) => (
    <motion.div
      className="absolute opacity-20"
      initial={{ 
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        scale: 0.8 * scale,
        rotate: rotation
      }}
      animate={{
        x: [
          Math.random() * window.innerWidth,
          Math.random() * window.innerWidth,
          Math.random() * window.innerWidth
        ],
        y: [
          Math.random() * window.innerHeight,
          Math.random() * window.innerHeight,
          Math.random() * window.innerHeight
        ],
        scale: [
          0.8 * scale,
          1.2 * scale,
          0.8 * scale
        ],
        rotate: [
          rotation,
          rotation + 360,
          rotation
        ],
        opacity: [
          0.1 * intensity,
          0.3 * intensity,
          0.1 * intensity
        ]
      }}
      transition={{
        duration: duration * intensity,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
      style={{
        filter: 'blur(0.5px)'
      }}
    >
      <svg
        width="60"
        height="80"
        viewBox="0 0 60 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-white"
      >
        {/* Book Cover */}
        <rect
          x="5"
          y="10"
          width="50"
          height="65"
          rx="3"
          fill="currentColor"
          opacity="0.8"
        />
        {/* Book Pages */}
        <rect
          x="8"
          y="13"
          width="44"
          height="59"
          rx="2"
          fill="white"
          opacity="0.9"
        />
        {/* Book Spine */}
        <rect
          x="5"
          y="10"
          width="8"
          height="65"
          rx="3"
          fill="currentColor"
          opacity="0.6"
        />
        {/* Book Title Lines */}
        <rect
          x="12"
          y="25"
          width="35"
          height="2"
          rx="1"
          fill="currentColor"
          opacity="0.3"
        />
        <rect
          x="12"
          y="30"
          width="25"
          height="2"
          rx="1"
          fill="currentColor"
          opacity="0.3"
        />
        <rect
          x="12"
          y="35"
          width="30"
          height="2"
          rx="1"
          fill="currentColor"
          opacity="0.3"
        />
        {/* Decorative Elements */}
        <circle
          cx="45"
          cy="20"
          r="2"
          fill="currentColor"
          opacity="0.4"
        />
        <circle
          cx="15"
          cy="60"
          r="1.5"
          fill="currentColor"
          opacity="0.4"
        />
      </svg>
    </motion.div>
  )

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-indigo-600/20" />
      
      {/* Floating Books */}
      <BookIcon delay={0} duration={25} scale={1.0} rotation={0} />
      <BookIcon delay={5} duration={30} scale={0.8} rotation={15} />
      <BookIcon delay={10} duration={20} scale={1.2} rotation={-10} />
      <BookIcon delay={15} duration={35} scale={0.9} rotation={25} />
      <BookIcon delay={20} duration={28} scale={1.1} rotation={-20} />
      <BookIcon delay={25} duration={22} scale={0.7} rotation={30} />
      
      {/* Subtle Particle Effects */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)"
          ]
        }}
        transition={{
          duration: 15 * intensity,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </div>
  )
}

export default MotionBackground
