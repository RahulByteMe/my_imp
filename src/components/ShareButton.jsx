import React, { useState } from 'react'

const ShareButton = () => {
  const [copied, setCopied] = useState(false)
  const [showOptions, setShowOptions] = useState(false)

  const currentUrl = window.location.href
  const shareText = "Hey, check this cute surprise I made for you 💖"
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy: ', err)
    }
  }

  const shareToWhatsApp = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + currentUrl)}`
    window.open(url, '_blank')
  }

  const shareToTelegram = () => {
    const url = `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`
    window.open(url, '_blank')
  }

  const shareToEmail = () => {
    const subject = "A cute surprise for you 💖"
    const body = `${shareText}\n\n${currentUrl}`
    const url = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.open(url)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="bg-white/20 backdrop-blur-sm border border-pink-200/50 text-gray-700 font-medium px-6 py-3 rounded-full hover:bg-white/30 transition-all duration-300 btn-hover"
      >
        <span className="flex items-center space-x-2">
          <span>📤</span>
          <span>Share this surprise</span>
        </span>
      </button>

      {showOptions && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 bg-white/90 backdrop-blur-sm border border-pink-200/50 rounded-xl shadow-lg p-4 min-w-[250px] z-50">
          <div className="space-y-3">
            <button
              onClick={copyToClipboard}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-pink-50 transition-colors duration-200"
            >
              <span className="text-xl">
                {copied ? '✅' : '📋'}
              </span>
              <span className="text-sm font-medium">
                {copied ? 'Copied!' : 'Copy link'}
              </span>
            </button>

            <button
              onClick={shareToWhatsApp}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-green-50 transition-colors duration-200"
            >
              <span className="text-xl">📱</span>
              <span className="text-sm font-medium">Share on WhatsApp</span>
            </button>

            <button
              onClick={shareToTelegram}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-blue-50 transition-colors duration-200"
            >
              <span className="text-xl">✈️</span>
              <span className="text-sm font-medium">Share on Telegram</span>
            </button>

            <button
              onClick={shareToEmail}
              className="w-full flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <span className="text-xl">📧</span>
              <span className="text-sm font-medium">Share via Email</span>
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-pink-200/30">
            <p className="text-xs text-gray-500 text-center">
              Share this link to surprise someone special! 💖
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ShareButton
