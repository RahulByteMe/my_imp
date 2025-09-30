import React, { useState, useEffect } from 'react'
import ConfettiButton from './ConfettiButton'

const ResponsePage = ({ response, onReset }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [showReset, setShowReset] = useState(false)

  const responses = {
    like: {
      emoji: '😘',
      message: 'Yay! You make my day',
      color: 'from-pink-400 to-rose-400'
    },
    love: {
      emoji: '❤️',
      message: 'Wow! My heart is yours',
      color: 'from-purple-400 to-pink-400'
    }
  }

  const currentResponse = responses[response]

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setShowReset(true), 1500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Response message */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-75'}`}>
          <div className="mb-8">
            <div className="text-8xl md:text-9xl mb-6 animate-heartbeat">
              {currentResponse.emoji}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6 leading-tight">
              {currentResponse.message}
            </h1>

            {/* Animated hearts */}
            <div className="flex justify-center space-x-4 mb-8">
              {[...Array(5)].map((_, i) => (
                <span 
                  key={i}
                  className="text-3xl animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  💖
                </span>
              ))}
            </div>

            {/* Special message based on response */}
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 border border-pink-200/50">
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                {response === 'like' 
                  ? "Every day with you feels brighter! Your smile is my favorite thing in the world 🌟"
                  : "You've captured my heart completely! I love you more than words can say 💕"
                }
              </p>
            </div>
          </div>

          {/* Reset button */}
          <div className={`transition-all duration-1000 delay-500 ${showReset ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
            <ConfettiButton
              onClick={onReset}
              text="Try again?"
              emoji="🔄"
              color="from-blue-400 to-purple-400"
              delay={0}
            />
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-4xl animate-float opacity-20">
          ✨
        </div>
        <div className="absolute top-20 right-10 text-3xl animate-float opacity-20" style={{ animationDelay: '1s' }}>
          💫
        </div>
        <div className="absolute bottom-20 left-20 text-3xl animate-float opacity-20" style={{ animationDelay: '2s' }}>
          🌟
        </div>
        <div className="absolute bottom-10 right-20 text-4xl animate-float opacity-20" style={{ animationDelay: '1.5s' }}>
          💖
        </div>
      </div>
    </div>
  )
}

export default ResponsePage
