import React, { useState } from 'react'
import confetti from 'canvas-confetti'

const ConfettiButton = ({ onClick, text, emoji, color, delay = 0 }) => {
  const [isPressed, setIsPressed] = useState(false)

  const handleClick = () => {
    setIsPressed(true)
    
    // Create confetti burst
    const count = 200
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

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    })

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    })

    // Call the original onClick after a short delay
    setTimeout(() => {
      onClick()
      setIsPressed(false)
    }, 500)
  }

  return (
    <button
      onClick={handleClick}
      disabled={isPressed}
      className={`
        relative overflow-hidden
        bg-gradient-to-r ${color}
        text-white font-bold text-lg md:text-xl
        px-8 md:px-12 py-4 md:py-6
        rounded-full
        shadow-lg hover:shadow-xl
        transform transition-all duration-300
        btn-hover
        ${isPressed ? 'scale-95' : 'scale-100'}
        ${delay ? `animation-delay-${delay}` : ''}
        disabled:opacity-70
        min-w-[200px]
      `}
      style={{ animationDelay: `${delay}ms` }}
    >
      <span className="flex items-center justify-center space-x-2">
        <span className="text-2xl">{emoji}</span>
        <span>{text}</span>
      </span>
      
      {/* Ripple effect */}
      <div className="absolute inset-0 bg-white/20 rounded-full transform scale-0 transition-transform duration-300 ease-out"></div>
    </button>
  )
}

export default ConfettiButton
