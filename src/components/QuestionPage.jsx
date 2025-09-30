import React, { useState, useEffect } from 'react'
import ConfettiButton from './ConfettiButton'
import ShareButton from './ShareButton'
import RatingComponent from './RatingComponent'
import InputComponent from './InputComponent'

const QuestionPage = ({ question, questionNumber, totalQuestions, onResponse, onReset }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [showButtons, setShowButtons] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setShowButtons(true), 800)
    return () => clearTimeout(timer)
  }, [question])

  const handleResponse = (response) => {
    onResponse(question.id, response)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-center items-center space-x-2 mb-2">
            <span className="text-sm text-gray-600">Question {questionNumber} of {totalQuestions}</span>
          </div>
          <div className="w-full max-w-md mx-auto bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-pink-400 to-purple-400 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Main question */}
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
          <h1 className="text-3xl md:text-5xl font-bold gradient-text mb-4 leading-tight">
            {question.title}
          </h1>
          
          <div className="text-xl md:text-2xl text-gray-700 mb-12">
            <span className="animate-wiggle inline-block">💖</span> {question.subtitle} <span className="animate-wiggle inline-block">💖</span>
          </div>
        </div>

        {/* Buttons/Input */}
        <div className={`transition-all duration-1000 delay-500 ${showButtons ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-10'}`}>
          {question.type === 'choice' && (
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              {question.options.map((option, index) => (
                <ConfettiButton
                  key={option.value}
                  onClick={() => handleResponse(option.value)}
                  text={option.text}
                  emoji={option.emoji}
                  color={option.color}
                  delay={index * 200}
                />
              ))}
            </div>
          )}

          {question.type === 'rating' && (
            <div className="mb-12">
              <RatingComponent
                maxRating={question.maxRating}
                onRating={handleResponse}
              />
            </div>
          )}

          {question.type === 'input' && (
            <div className="mb-12">
              <InputComponent
                onInput={handleResponse}
                placeholder="Tell me something nice... 💭"
              />
            </div>
          )}

          {/* Share button */}
          <div className="mt-8">
            <ShareButton />
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 text-4xl animate-float opacity-30">
          💝
        </div>
        <div className="absolute top-20 right-10 text-3xl animate-float opacity-30" style={{ animationDelay: '1s' }}>
          💖
        </div>
        <div className="absolute bottom-20 left-20 text-3xl animate-float opacity-30" style={{ animationDelay: '2s' }}>
          💕
        </div>
        <div className="absolute bottom-10 right-20 text-4xl animate-float opacity-30" style={{ animationDelay: '1.5s' }}>
          🌸
        </div>
      </div>
    </div>
  )
}

export default QuestionPage
