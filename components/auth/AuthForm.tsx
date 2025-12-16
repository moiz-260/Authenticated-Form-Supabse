'use client'

import { useState } from 'react'
import AuthTabs from './AuthTabs'
import MessageDisplay from './MessageDisplay'
import SignInForm from './SignInForm'
import SignUpForm from './SignUpForm'
import { supabase } from '@/lib/supabase'

type Message = { type: 'success' | 'error'; text: string } | null

export default function AuthForm() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<Message>(null)

  const [signUpData, setSignUpData] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [signInData, setSignInData] = useState({
    email: '',
    password: '',
  })

  const handleTabChange = (isSignUpTab: boolean) => {
    setIsSignUp(isSignUpTab)
    setMessage(null)
  }

  const simulateSubmit = (label: 'sign-in' | 'sign-up', reset: () => void) => {
    setLoading(true)
    setMessage(null)
    setTimeout(() => {
      setMessage({
        type: 'success',
        text: `Handled ${label}. Replace with your Supabase call.`,
      })
      reset()
      setLoading(false)
    }, 600)
  }

  const handleSignUp = async (e: React.FormEvent) => {
    setLoading(true);
    setMessage(null);
    const { error } = await supabase.auth.signUp({
      email: signUpData.email,
      password: signUpData.password,
      options: { data: { username: signUpData.username } },
    });
    if (error) setMessage({ type: 'error', text: error.message });
    else setMessage({ type: 'success', text: 'Check your email to confirm.' });
    setLoading(false);
  }

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)
    const { error } = await supabase.auth.signInWithPassword({
      email: signInData.email,
      password: signInData.password,
    })
    if (error) setMessage({ type: 'error', text: error.message })
    else setMessage({ type: 'success', text: 'Signed in!' })
    setLoading(false)
  }

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        <AuthTabs isSignUp={isSignUp} onTabChange={handleTabChange} />

        <div className="p-8">
          <MessageDisplay message={message} />

          {!isSignUp && (
            <SignInForm
              email={signInData.email}
              password={signInData.password}
              loading={loading}
              onEmailChange={(email) => setSignInData({ ...signInData, email })}
              onPasswordChange={(password) =>
                setSignInData({ ...signInData, password })
              }
              onSubmit={handleSignIn}
            />
          )}

          {isSignUp && (
            <SignUpForm
              username={signUpData.username}
              email={signUpData.email}
              password={signUpData.password}
              loading={loading}
              onUsernameChange={(username) =>
                setSignUpData({ ...signUpData, username })
              }
              onEmailChange={(email) => setSignUpData({ ...signUpData, email })}
              onPasswordChange={(password) =>
                setSignUpData({ ...signUpData, password })
              }
              onSubmit={handleSignUp}
            />
          )}
        </div>
      </div>

      <p className="mt-6 text-center text-sm text-gray-600">
        Connect Supabase where noted in the handler.
      </p>
    </div>
  )
}

