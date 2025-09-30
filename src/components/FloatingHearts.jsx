import React, { useState, useEffect } from 'react'

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const createHeart = () => {
      const newHeart = {
        id: Date.now() + Math.random(),
        x: Math.random() * 100,
        delay: Math.random() * 6,
        size: Math.random() * 20 + 15,
        emoji: ['💖', '💕', '💝', '💗', '💘', '💞'][Math.floor(Math.random() * 6)]
      }
      setHearts(prev => [...prev, newHeart])

      // Remove heart after animation
      setTimeout(() => {
        setHearts(prev => prev.filter(heart => heart.id !== newHeart.id))
      }, 6000)
    }

    // Create hearts periodically
    const interval = setInterval(createHeart, 800)
    
    // Create initial hearts
    for (let i = 0; i < 5; i++) {
      setTimeout(createHeart, i * 200)
    }

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="floating-heart"
          style={{
            left: `${heart.x}%`,
            animationDelay: `${heart.delay}s`,
            fontSize: `${heart.size}px`,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  )
}

export default FloatingHearts
