import React, { useState, useEffect } from 'react'

const LandingPage = ({ onNext }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [showText, setShowText] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setShowText(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-2xl mx-auto">
        {/* Animated heart emoji */}
        <div className={`mb-8 transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
          <div className="text-8xl md:text-9xl animate-heartbeat">
            💖
          </div>
        </div>

        {/* Greeting text with fade-in animation */}
        <div className={`transition-all duration-1000 delay-300 ${showText ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Hey cutie!
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed">
            I have a special question for you... 💕
          </p>
          
          {/* Sparkle effect */}
          <div className="flex justify-center space-x-2 mb-8">
            {[...Array(5)].map((_, i) => (
              <span 
                key={i}
                className="text-2xl animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                ✨
              </span>
            ))}
          </div>

          {/* Auto-progress indicator */}
          <div className="flex justify-center mb-6">
            <div className="w-32 h-1 bg-pink-200 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-pink-400 to-purple-400 rounded-full animate-pulse-slow"></div>
            </div>
          </div>

          <p className="text-sm text-gray-500 animate-pulse">
            Get ready for something sweet... 💝
          </p>
        </div>
      </div>
    </div>
  )
}

export default LandingPage
