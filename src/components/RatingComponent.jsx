import React, { useState } from 'react'
import confetti from 'canvas-confetti'

const RatingComponent = ({ maxRating, onRating }) => {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)

  const handleRatingClick = (value) => {
    setRating(value)
    
    // Create confetti burst
    const count = 100 + (value * 20)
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

    // Call the rating callback after a short delay
    setTimeout(() => {
      onRating(value)
    }, 800)
  }

  return (
    <div className="flex flex-col items-center">
      <div className="flex space-x-2 mb-4">
        {[...Array(maxRating)].map((_, index) => {
          const value = index + 1
          const isActive = value <= (hoveredRating || rating)
          
          return (
            <button
              key={index}
              onClick={() => handleRatingClick(value)}
              onMouseEnter={() => setHoveredRating(value)}
              onMouseLeave={() => setHoveredRating(0)}
              className={`
                text-4xl md:text-5xl transition-all duration-300 transform
                ${isActive ? 'scale-110' : 'scale-100'}
                ${isActive ? 'animate-bounce' : ''}
                hover:scale-110
              `}
              style={{
                animationDelay: `${index * 0.1}s`
              }}
            >
              {isActive ? '💖' : '🤍'}
            </button>
          )
        })}
      </div>
      
      {rating > 0 && (
        <div className="text-center">
          <p className="text-lg font-medium text-gray-700 mb-2">
            {rating === maxRating && "Perfect! You're amazing! 💯"}
            {rating >= maxRating * 0.8 && "Wow! That's so sweet! 😍"}
            {rating >= maxRating * 0.6 && "Nice! I like that! 😊"}
            {rating >= maxRating * 0.4 && "Thanks! Not bad! 😏"}
            {rating < maxRating * 0.4 && "Hmm... I'll try harder! 😅"}
          </p>
          <p className="text-sm text-gray-500">
            You rated: {rating}/{maxRating}
          </p>
        </div>
      )}
    </div>
  )
}

export default RatingComponent
