'use client'

interface AuthTabsProps {
  isSignUp: boolean
  onTabChange: (isSignUp: boolean) => void
}

export default function AuthTabs({ isSignUp, onTabChange }: AuthTabsProps) {
  return (
    <div className="flex border-b border-gray-200">
      <button
        onClick={() => onTabChange(false)}
        className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
          !isSignUp
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
        }`}
      >
        Sign In
      </button>
      <button
        onClick={() => onTabChange(true)}
        className={`flex-1 py-4 px-6 text-center font-semibold transition-all duration-300 ${
          isSignUp
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
        }`}
      >
        Sign Up
      </button>
    </div>
  )
}

