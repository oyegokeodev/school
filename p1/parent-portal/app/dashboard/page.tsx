'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import { 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  Award,
  Bell,
  Star,
  Heart,
  Zap
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')

    if (!token || !userData) {
      router.push('/')
      return
    }

    setUser(JSON.parse(userData))
    fetchDashboardData(token)
  }, [])

  const fetchDashboardData = async (token: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard/stats`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      const data = await response.json()
      if (data.success) {
        setStats(data.data)
      }
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      
      <div className="flex-1 p-8 overflow-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-2">
            <h1 className="fun-heading text-5xl text-white">
              Hello, {user?.firstName}! 👋
            </h1>
          </div>
          <p className="text-white text-xl font-semibold opacity-90">
            Welcome to your learning adventure! 🚀
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="stat-card border-yellow-400 bg-gradient-to-br from-yellow-50 to-yellow-100">
            <div className="flex items-center justify-between mb-3">
              <div className="achievement-badge bg-gradient-to-br from-yellow-400 to-orange-500">
                📚
              </div>
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
            <h3 className="text-gray-600 font-semibold mb-1">Assignments</h3>
            <p className="text-3xl font-bold text-gray-800 fun-heading">12</p>
            <p className="text-sm text-gray-500 mt-1">3 pending</p>
          </div>

          <div className="stat-card border-green-400 bg-gradient-to-br from-green-50 to-green-100">
            <div className="flex items-center justify-between mb-3">
              <div className="achievement-badge bg-gradient-to-br from-green-400 to-emerald-500">
                ✅
              </div>
              <Star className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-gray-600 font-semibold mb-1">Attendance</h3>
            <p className="text-3xl font-bold text-gray-800 fun-heading">95%</p>
            <p className="text-sm text-gray-500 mt-1">Excellent!</p>
          </div>

          <div className="stat-card border-blue-400 bg-gradient-to-br from-blue-50 to-blue-100">
            <div className="flex items-center justify-between mb-3">
              <div className="achievement-badge bg-gradient-to-br from-blue-400 to-cyan-500">
                🏆
              </div>
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-gray-600 font-semibold mb-1">Average Grade</h3>
            <p className="text-3xl font-bold text-gray-800 fun-heading">A</p>
            <p className="text-sm text-gray-500 mt-1">Keep it up!</p>
          </div>

          <div className="stat-card border-pink-400 bg-gradient-to-br from-pink-50 to-pink-100">
            <div className="flex items-center justify-between mb-3">
              <div className="achievement-badge bg-gradient-to-br from-pink-400 to-rose-500">
                ⭐
              </div>
              <Zap className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="text-gray-600 font-semibold mb-1">Achievements</h3>
            <p className="text-3xl font-bold text-gray-800 fun-heading">24</p>
            <p className="text-sm text-gray-500 mt-1">Amazing!</p>
          </div>
        </div>

        {/* Recent Activity & Announcements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Announcements */}
          <div className="card-gradient rounded-3xl p-6 border-4 border-white border-opacity-50 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h2 className="fun-heading text-2xl text-gray-800">📢 Announcements</h2>
            </div>
            
            <div className="space-y-3">
              {stats?.recentAnnouncements?.slice(0, 3).map((announcement: any, index: number) => (
                <div key={index} className="p-4 bg-white rounded-2xl border-2 border-purple-200 hover:border-purple-400 transition-all cursor-pointer">
                  <h3 className="font-bold text-gray-800 mb-1">{announcement.title}</h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(announcement.publishDate).toLocaleDateString()}
                  </p>
                </div>
              )) || (
                <p className="text-gray-500 text-center py-8">No announcements yet</p>
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="card-gradient rounded-3xl p-6 border-4 border-white border-opacity-50 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <h2 className="fun-heading text-2xl text-gray-800">🎉 Upcoming Events</h2>
            </div>
            
            <div className="space-y-3">
              {stats?.upcomingEvents?.slice(0, 3).map((event: any, index: number) => (
                <div key={index} className="p-4 bg-white rounded-2xl border-2 border-blue-200 hover:border-blue-400 transition-all cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="text-2xl">{
                      event.type === 'sports' ? '⚽' :
                      event.type === 'cultural' ? '🎭' :
                      event.type === 'academic' ? '📖' : '🎈'
                    }</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{event.title}</h3>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(event.startDate).toLocaleDateString()} • {event.startTime}
                      </p>
                    </div>
                  </div>
                </div>
              )) || (
                <p className="text-gray-500 text-center py-8">No upcoming events</p>
              )}
            </div>
          </div>
        </div>

        {/* Fun Motivational Section */}
        <div className="mt-8 card-gradient rounded-3xl p-8 border-4 border-white border-opacity-50 shadow-xl text-center">
          <div className="flex justify-center gap-4 mb-4">
            <span className="text-4xl animate-bounce-slow">🌟</span>
            <span className="text-4xl animate-wiggle">✨</span>
            <span className="text-4xl animate-bounce-slow">🎯</span>
          </div>
          <h2 className="fun-heading text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
            You're Doing Amazing!
          </h2>
          <p className="text-gray-700 text-lg font-semibold">
            Keep up the great work and continue to shine bright! 💫
          </p>
        </div>
      </div>
    </div>
  )
}
