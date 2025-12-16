'use client'

interface MessageDisplayProps {
  message: { type: 'success' | 'error'; text: string } | null
}

export default function MessageDisplay({ message }: MessageDisplayProps) {
  if (!message) return null

  return (
    <div
      className={`mb-6 p-4 rounded-lg ${
        message.type === 'success'
          ? 'bg-green-50 text-green-800 border border-green-200'
          : 'bg-red-50 text-red-800 border border-red-200'
      }`}
    >
      <p className="text-sm font-medium">{message.text}</p>
    </div>
  )
}

