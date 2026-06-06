import { useState, useEffect } from 'react'

export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const bgColor = {
    success: 'bg-green-50 text-green-800 border-green-200',
    error: 'bg-red-50 text-red-800 border-red-200',
    info: 'bg-blue-50 text-blue-800 border-blue-200',
  }[type]

  return (
    <div className={`fixed top-4 right-4 px-4 py-3 rounded-lg border ${bgColor} shadow-lg animate-in fade-in slide-in-from-top-2`}>
      {message}
    </div>
  )
}
