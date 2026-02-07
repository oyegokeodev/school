'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { BookOpen, Sparkles, GraduationCap } from 'lucide-react'
import toast from 'react-hot-toast'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })

      const data = await response.json()

      if (data.success) {
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data.user))
        toast.success('🎉 Welcome to BrightMinds!')
        router.push('/dashboard')
      } else {
        toast.error(data.message || 'Login failed')
      }
    } catch (error) {
      toast.error('Something went wrong!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      {/* Floating elements */}
      <div className="absolute top-20 left-10 animate-float">
        <BookOpen className="w-16 h-16 text-yellow-300 opacity-70" />
      </div>
      <div className="absolute bottom-20 right-10 animate-bounce-slow">
        <GraduationCap className="w-20 h-20 text-pink-300 opacity-70" />
      </div>
      <div className="absolute top-1/2 right-20 animate-wiggle">
        <Sparkles className="w-12 h-12 text-blue-300 opacity-70" />
      </div>

      {/* Login Card */}
      <div className="card-gradient max-w-md w-full rounded-3xl shadow-2xl p-8 border-4 border-white border-opacity-50 relative z-10">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4 shadow-xl animate-bounce-slow">
            <GraduationCap className="w-12 h-12 text-white" />
          </div>
          <h1 className="fun-heading text-4xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
            BrightMinds
          </h1>
          <p className="text-gray-600 font-semibold">Primary School Portal</p>
          <div className="flex justify-center gap-2 mt-3">
            <span className="text-2xl">📚</span>
            <span className="text-2xl">✨</span>
            <span className="text-2xl">🎨</span>
            <span className="text-2xl">🌟</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-semibold mb-2 fun-heading">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-3 border-purple-300 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all outline-none bg-white"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2 fun-heading">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-3 border-purple-300 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-purple-500 transition-all outline-none bg-white"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary text-lg fun-heading"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                Loading...
              </span>
            ) : (
              '🚀 Let\'s Learn!'
            )}
          </button>
        </form>

        {/* Demo Credentials */}
        <div className="mt-6 p-4 bg-blue-50 rounded-2xl border-2 border-blue-200">
          <p className="text-xs font-semibold text-blue-800 mb-2">Demo Credentials:</p>
          <p className="text-xs text-blue-700">Parent: parent@demo.com / password123</p>
          <p className="text-xs text-blue-700">Student: student@demo.com / password123</p>
        </div>
      </div>
    </div>
  )
}
