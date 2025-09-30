import React, { useState, useEffect } from 'react'

const CursorHearts = () => {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Only create hearts occasionally to avoid spam
      if (Math.random() > 0.95) {
        const newHeart = {
          id: Date.now() + Math.random(),
          x: e.clientX,
          y: e.clientY,
          emoji: ['💖', '💕', '💝'][Math.floor(Math.random() * 3)]
        }
        
        setHearts(prev => [...prev, newHeart])

        // Remove heart after animation
        setTimeout(() => {
          setHearts(prev => prev.filter(heart => heart.id !== newHeart.id))
        }, 1000)
      }
    }

    const handleClick = (e) => {
      // Create more hearts on click
      for (let i = 0; i < 3; i++) {
        const newHeart = {
          id: Date.now() + Math.random() + i,
          x: e.clientX + (Math.random() - 0.5) * 50,
          y: e.clientY + (Math.random() - 0.5) * 50,
          emoji: ['💖', '💕', '💝', '💗'][Math.floor(Math.random() * 4)]
        }
        
        setHearts(prev => [...prev, newHeart])

        // Remove heart after animation
        setTimeout(() => {
          setHearts(prev => prev.filter(heart => heart.id !== newHeart.id))
        }, 1000)
      }
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-20">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-bounce-slow"
          style={{
            left: heart.x - 10,
            top: heart.y - 10,
            fontSize: '20px',
            animationDuration: '1s',
            animationIterationCount: '1'
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  )
}

export default CursorHearts
