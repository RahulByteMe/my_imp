import React, { useState, useEffect } from 'react'
import LandingPage from './components/LandingPage'
import QuestionPage from './components/QuestionPage'
import FinalResponsePage from './components/FinalResponsePage'
import FloatingHearts from './components/FloatingHearts'
import CursorHearts from './components/CursorHearts'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [responses, setResponses] = useState([])
  const [showFloatingHearts, setShowFloatingHearts] = useState(true)

  const questions = [
    {
      id: 'like_me',
      title: 'Do you like me? 💕',
      subtitle: 'Be honest! 😏',
      type: 'choice',
      options: [
        { text: 'Yes! ❤️', emoji: '❤️', value: 'yes', color: 'from-pink-400 to-rose-400' },
        { text: 'Not really 😅', emoji: '😅', value: 'no', color: 'from-gray-400 to-gray-500' }
      ]
    },
    {
      id: 'think_cute',
      title: 'Do you think I\'m cute? 😏',
      subtitle: 'Don\'t lie!',
      type: 'choice',
      options: [
        { text: 'Super cute! 😍', emoji: '😍', value: 'yes', color: 'from-pink-400 to-purple-400' },
        { text: 'Meh 😇', emoji: '😇', value: 'meh', color: 'from-blue-400 to-indigo-400' }
      ]
    },
    {
      id: 'hangout_again',
      title: 'Would you hang out with me again? 🌟',
      subtitle: 'I promise I\'m fun!',
      type: 'choice',
      options: [
        { text: 'Absolutely! 🌟', emoji: '🌟', value: 'yes', color: 'from-yellow-400 to-orange-400' },
        { text: 'Maybe later 😅', emoji: '😅', value: 'maybe', color: 'from-gray-400 to-gray-500' }
      ]
    },
    {
      id: 'enjoy_talking',
      title: 'Do you enjoy talking to me? 💬',
      subtitle: 'I hope so!',
      type: 'choice',
      options: [
        { text: 'Love it! 💬', emoji: '💬', value: 'yes', color: 'from-blue-400 to-purple-400' },
        { text: 'Sometimes 😇', emoji: '😇', value: 'sometimes', color: 'from-green-400 to-teal-400' }
      ]
    },
    {
      id: 'emoji_describes',
      title: 'Which emoji describes me best? 🤔',
      subtitle: 'Pick one that fits!',
      type: 'choice',
      options: [
        { text: '😎', emoji: '😎', value: 'cool', color: 'from-blue-400 to-indigo-400' },
        { text: '😂', emoji: '😂', value: 'funny', color: 'from-yellow-400 to-orange-400' },
        { text: '😍', emoji: '😍', value: 'amazing', color: 'from-pink-400 to-purple-400' }
      ]
    },
    {
      id: 'mini_adventure',
      title: 'Would you want to go on a mini adventure with me? 🚴‍♂️',
      subtitle: 'Just the two of us!',
      type: 'choice',
      options: [
        { text: 'Yes! Let\'s go! 🚴‍♂️', emoji: '🚴‍♂️', value: 'yes', color: 'from-green-400 to-blue-400' },
        { text: 'I\'d rather go alone 😅', emoji: '😅', value: 'alone', color: 'from-gray-400 to-gray-500' }
      ]
    },
    {
      id: 'good_friends',
      title: 'Do you think we could be good friends? 🤝',
      subtitle: 'Or maybe more? 😏',
      type: 'choice',
      options: [
        { text: 'Best friends! 🤝', emoji: '🤝', value: 'yes', color: 'from-green-400 to-emerald-400' },
        { text: 'Just acquaintances 😇', emoji: '😇', value: 'acquaintances', color: 'from-blue-400 to-indigo-400' }
      ]
    },
    {
      id: 'ask_out',
      title: 'If I asked you out, would you say yes? 💖',
      subtitle: 'Hypothetically speaking... 😏',
      type: 'choice',
      options: [
        { text: 'Yes! 💖', emoji: '💖', value: 'yes', color: 'from-pink-400 to-purple-400' },
        { text: 'Maybe 😏', emoji: '😏', value: 'maybe', color: 'from-yellow-400 to-amber-400' }
      ]
    },
    {
      id: 'find_funny',
      title: 'Do you find me funny? 😆',
      subtitle: 'I try my best!',
      type: 'choice',
      options: [
        { text: 'Hilarious! 😆', emoji: '😆', value: 'yes', color: 'from-yellow-400 to-orange-400' },
        { text: 'Nah 😅', emoji: '😅', value: 'no', color: 'from-gray-400 to-gray-500' }
      ]
    },
    {
      id: 'scale_like',
      title: 'On a scale of 1-10, how much do you like me? 💯',
      subtitle: 'Be generous! 😘',
      type: 'rating',
      maxRating: 10
    },
    {
      id: 'favorite_today',
      title: 'What was your favorite thing about today? 💭',
      subtitle: 'Tell me something nice!',
      type: 'input'
    },
    {
      id: 'stay_touch',
      title: 'Should we stay in touch? 📱',
      subtitle: 'I\'d love to!',
      type: 'choice',
      options: [
        { text: 'Yes! 📱', emoji: '📱', value: 'yes', color: 'from-blue-400 to-purple-400' },
        { text: 'No 😅', emoji: '😅', value: 'no', color: 'from-gray-400 to-gray-500' }
      ]
    }
  ]

  const handleResponse = (questionId, response) => {
    const newResponses = [...responses, { questionId, response }]
    setResponses(newResponses)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      setCurrentPage('final_response')
      setShowFloatingHearts(false)
    }
  }

  const resetPage = () => {
    setCurrentPage('landing')
    setCurrentQuestionIndex(0)
    setResponses([])
    setShowFloatingHearts(true)
  }

  const goToQuestion = () => {
    setCurrentPage('question')
  }

  useEffect(() => {
    // Auto-transition to question page after 3 seconds
    if (currentPage === 'landing') {
      const timer = setTimeout(() => {
        setCurrentPage('question')
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [currentPage])

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 heart-cursor relative overflow-hidden">
      {showFloatingHearts && <FloatingHearts />}
      <CursorHearts />
      
      <div className="relative z-10">
        {currentPage === 'landing' && <LandingPage onNext={goToQuestion} />}
        {currentPage === 'question' && (
          <QuestionPage 
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onResponse={handleResponse}
            onReset={resetPage}
          />
        )}
        {currentPage === 'final_response' && (
          <FinalResponsePage 
            responses={responses}
            questions={questions}
            onReset={resetPage}
          />
        )}
      </div>
    </div>
  )
}

export default App
