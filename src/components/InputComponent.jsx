import React, { useState } from 'react'
import confetti from 'canvas-confetti'

const InputComponent = ({ onInput, placeholder }) => {
  const [inputValue, setInputValue] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = () => {
    if (inputValue.trim()) {
      setIsSubmitted(true)
      
      // Create confetti burst
      const count = 150
      const defaults = {
        origin: { y: 0.7 },
        colors: ['#ff6b9d', '#c44569', '#f8b500', '#ff9ff3', '#f368e0']
      }

      function fire(particleRatio, opts) {
        confetti({
          ...defaults,
          ...opts,
          particleCount: Math.floor(count * particleRatio)
        })
      }

      fire(0.25, {
        spread: 26,
        startVelocity: 55,
      })

      fire(0.2, {
        spread: 60,
      })

      fire(0.35, {
        spread: 100,
        decay: 0.91,
        scalar: 0.8
      })

      // Call the input callback after a short delay
      setTimeout(() => {
        onInput(inputValue.trim())
      }, 800)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit()
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="relative">
        <textarea
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder={placeholder}
          className={`
            w-full h-32 px-6 py-4 
            bg-white/30 backdrop-blur-sm 
            border-2 border-pink-200/50 
            rounded-2xl 
            text-gray-700 placeholder-gray-500
            focus:outline-none focus:border-pink-400 
            focus:ring-4 focus:ring-pink-200/30
            transition-all duration-300
            resize-none
            text-center text-lg
            ${isSubmitted ? 'animate-pulse' : ''}
          `}
          disabled={isSubmitted}
        />
        
        {/* Floating hearts around input */}
        <div className="absolute -top-2 -left-2 text-2xl animate-bounce opacity-60">
          💖
        </div>
        <div className="absolute -top-2 -right-2 text-2xl animate-bounce opacity-60" style={{ animationDelay: '0.5s' }}>
          💕
        </div>
        <div className="absolute -bottom-2 -left-2 text-2xl animate-bounce opacity-60" style={{ animationDelay: '1s' }}>
          💝
        </div>
        <div className="absolute -bottom-2 -right-2 text-2xl animate-bounce opacity-60" style={{ animationDelay: '1.5s' }}>
          💗
        </div>
      </div>

      <button
        onClick={handleSubmit}
        disabled={!inputValue.trim() || isSubmitted}
        className={`
          mt-6 px-8 py-3 
          bg-gradient-to-r from-pink-400 to-purple-400 
          text-white font-bold text-lg
          rounded-full 
          shadow-lg hover:shadow-xl
          transform transition-all duration-300
          btn-hover
          ${!inputValue.trim() || isSubmitted ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}
          ${isSubmitted ? 'animate-pulse' : ''}
        `}
      >
        {isSubmitted ? (
          <span className="flex items-center space-x-2">
            <span>✨</span>
            <span>Sending your sweet message...</span>
          </span>
        ) : (
          <span className="flex items-center space-x-2">
            <span>💌</span>
            <span>Send Message</span>
          </span>
        )}
      </button>

      {isSubmitted && (
        <div className="mt-4 text-center">
          <p className="text-lg font-medium text-gray-700 animate-fade-in">
            Aww, that's so sweet! 😘💖
          </p>
        </div>
      )}
    </div>
  )
}

export default InputComponent
