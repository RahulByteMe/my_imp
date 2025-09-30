import React, { useState, useEffect } from 'react'
import ConfettiButton from './ConfettiButton'

const FinalResponsePage = ({ responses, questions, onReset }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [showReset, setShowReset] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer1 = setTimeout(() => setShowResults(true), 800)
    const timer2 = setTimeout(() => setShowReset(true), 2000)
    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  // Calculate score and generate response
  const calculateScore = () => {
    let score = 0
    let maxScore = 0

    responses.forEach(response => {
      const question = questions.find(q => q.id === response.questionId)
      if (question) {
        maxScore++
        
        if (question.type === 'choice') {
          if (response.response === 'yes' || response.response === 'amazing' || 
              response.response === 'cool' || response.response === 'funny') {
            score++
          }
        } else if (question.type === 'rating') {
          score += response.response / question.maxRating
        } else if (question.type === 'input') {
          score += 0.8 // Input responses are generally positive
        }
      }
    })

    return { score, maxScore, percentage: (score / maxScore) * 100 }
  }

  const { score, maxScore, percentage } = calculateScore()

  const getResponseMessage = () => {
    if (percentage >= 80) {
      return {
        emoji: '😍',
        title: 'Wow! You really like me! 💕',
        message: 'This is amazing! Looks like someone has a crush on me 😏💖',
        color: 'from-pink-400 to-purple-400'
      }
    } else if (percentage >= 60) {
      return {
        emoji: '😊',
        title: 'Nice! You seem to like me! 😘',
        message: 'I can see you\'re warming up to me! Maybe we should hang out more often 😉',
        color: 'from-blue-400 to-purple-400'
      }
    } else if (percentage >= 40) {
      return {
        emoji: '😏',
        title: 'Hmm... Mixed signals! 🤔',
        message: 'I see some potential here! Maybe I need to try a bit harder to win you over 😅',
        color: 'from-yellow-400 to-orange-400'
      }
    } else {
      return {
        emoji: '😅',
        title: 'Well... I\'ll keep trying! 😄',
        message: 'Looks like I have some work to do! But hey, I\'m not giving up that easily 😏💪',
        color: 'from-gray-400 to-blue-400'
      }
    }
  }

  const responseData = getResponseMessage()

  // Get some specific responses for display
  const getHighlights = () => {
    const highlights = []
    
    // Check for specific positive responses
    responses.forEach(response => {
      const question = questions.find(q => q.id === response.questionId)
      if (question && response.response) {
        if (response.questionId === 'like_me' && response.response === 'yes') {
          highlights.push('You said you like me! ❤️')
        }
        if (response.questionId === 'think_cute' && response.response === 'yes') {
          highlights.push('You think I\'m cute! 😍')
        }
        if (response.questionId === 'ask_out' && response.response === 'yes') {
          highlights.push('You\'d say yes if I asked you out! 💖')
        }
        if (response.questionId === 'scale_like' && response.response >= 8) {
          highlights.push(`You rated me ${response.response}/10! 💯`)
        }
      }
    })
    
    return highlights.slice(0, 3) // Show max 3 highlights
  }

  const highlights = getHighlights()

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Main response */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform scale-100' : 'opacity-0 transform scale-75'}`}>
          <div className="mb-8">
            <div className="text-8xl md:text-9xl mb-6 animate-heartbeat">
              {responseData.emoji}
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-6 leading-tight">
              {responseData.title}
            </h1>

            {/* Score display */}
            <div className="bg-white/30 backdrop-blur-sm rounded-2xl p-6 md:p-8 mb-8 border border-pink-200/50">
              <div className="mb-4">
                <div className="text-3xl font-bold text-gray-800 mb-2">
                  Compatibility Score: {Math.round(percentage)}%
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                  <div 
                    className="bg-gradient-to-r from-pink-400 to-purple-400 h-4 rounded-full transition-all duration-1000"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
              
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                {responseData.message}
              </p>

              {/* Highlights */}
              {highlights.length > 0 && (
                <div className="text-left">
                  <h3 className="text-lg font-semibold text-gray-800 mb-3">Sweet Highlights: 💕</h3>
                  <ul className="space-y-2">
                    {highlights.map((highlight, index) => (
                      <li key={index} className="flex items-center space-x-2 text-gray-700">
                        <span className="text-pink-400">✨</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Fun stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-pink-200/30">
                <div className="text-2xl mb-1">📊</div>
                <div className="text-sm text-gray-600">Questions Answered</div>
                <div className="text-xl font-bold text-gray-800">{responses.length}</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-pink-200/30">
                <div className="text-2xl mb-1">💖</div>
                <div className="text-sm text-gray-600">Sweet Score</div>
                <div className="text-xl font-bold text-gray-800">{Math.round(percentage)}%</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-pink-200/30">
                <div className="text-2xl mb-1">😘</div>
                <div className="text-sm text-gray-600">Overall Vibe</div>
                <div className="text-xl font-bold text-gray-800">
                  {percentage >= 70 ? 'Amazing!' : percentage >= 50 ? 'Good!' : 'Keep trying!'}
                </div>
              </div>
            </div>
          </div>

          {/* Reset button */}
          <div className={`transition-all duration-1000 delay-500 ${showReset ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
            <ConfettiButton
              onClick={onReset}
              text="Take the quiz again?"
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

export default FinalResponsePage
