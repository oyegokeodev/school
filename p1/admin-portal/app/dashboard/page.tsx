'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import AdminSidebar from '@/components/AdminSidebar'
import StatsCard from '@/components/StatsCard'
import {
  Users,
  GraduationCap,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  DollarSign,
  UserCheck
} from 'lucide-react'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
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

    const parsedUser = JSON.parse(userData)
    if (!['admin', 'teacher', 'owner'].includes(parsedUser.role)) {
      router.push('/')
      return
    }

    setUser(parsedUser)
    fetchDashboardData(token)
  }, [])

  const fetchDashboardData = async (token: string) => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/dashboard/stats`, {
        headers: { 'Authorization': `Bearer ${token}` }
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  const getRoleGreeting = () => {
    switch(user?.role) {
      case 'owner': return 'School Owner Dashboard'
      case 'admin': return 'Administrator Dashboard'
      case 'teacher': return 'Teacher Dashboard'
      default: return 'Dashboard'
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 p-8 overflow-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-gray-600">{getRoleGreeting()}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Students"
            value={stats?.stats?.students || '0'}
            icon={Users}
            color="blue"
            trend="+12%"
          />
          <StatsCard
            title="Total Teachers"
            value={stats?.stats?.teachers || '0'}
            icon={GraduationCap}
            color="purple"
            trend="+3%"
          />
          <StatsCard
            title="Today's Attendance"
            value={stats?.stats?.todayAttendance || '0'}
            icon={UserCheck}
            color="green"
            trend="95%"
          />
          <StatsCard
            title="Upcoming Events"
            value={stats?.stats?.upcomingEvents || '0'}
            icon={Calendar}
            color="orange"
            trend="This month"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Announcements */}
          <div className="admin-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Recent Announcements</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View All
              </button>
            </div>
            <div className="space-y-3">
              {stats?.recentAnnouncements?.slice(0, 5).map((announcement: any, index: number) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{announcement.title}</h3>
                      <p className="text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          announcement.priority === 'high' ? 'bg-red-100 text-red-700' :
                          announcement.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {announcement.priority}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(announcement.publishDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )) || (
                <p className="text-gray-500 text-center py-8">No announcements</p>
              )}
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="admin-card p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">Upcoming Events</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View Calendar
              </button>
            </div>
            <div className="space-y-3">
              {stats?.upcomingEvents?.slice(0, 5).map((event: any, index: number) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: event.color + '20' }}>
                      <Calendar className="w-6 h-6" style={{ color: event.color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{event.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {new Date(event.startDate).toLocaleDateString()} at {event.startTime}
                      </p>
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full mt-2 inline-block">
                        {event.type}
                      </span>
                    </div>
                  </div>
                </div>
              )) || (
                <p className="text-gray-500 text-center py-8">No upcoming events</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        {(user?.role === 'admin' || user?.role === 'owner') && (
          <div className="mt-6 admin-card p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg border border-blue-200 transition-colors">
                <Users className="w-8 h-8 text-blue-600 mb-2" />
                <p className="font-medium text-gray-800">Add Student</p>
              </button>
              <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg border border-purple-200 transition-colors">
                <GraduationCap className="w-8 h-8 text-purple-600 mb-2" />
                <p className="font-medium text-gray-800">Add Teacher</p>
              </button>
              <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg border border-green-200 transition-colors">
                <BookOpen className="w-8 h-8 text-green-600 mb-2" />
                <p className="font-medium text-gray-800">New Class</p>
              </button>
              <button className="p-4 bg-orange-50 hover:bg-orange-100 rounded-lg border border-orange-200 transition-colors">
                <Calendar className="w-8 h-8 text-orange-600 mb-2" />
                <p className="font-medium text-gray-800">Create Event</p>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
