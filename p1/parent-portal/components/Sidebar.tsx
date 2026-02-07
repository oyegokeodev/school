'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  Home,
  BookOpen,
  ClipboardList,
  Calendar,
  DollarSign,
  Award,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard', color: 'from-purple-500 to-pink-500', emoji: '🏠' },
    { icon: BookOpen, label: 'Grades', path: '/grades', color: 'from-blue-500 to-cyan-500', emoji: '📊' },
    { icon: ClipboardList, label: 'Assignments', path: '/assignments', color: 'from-green-500 to-emerald-500', emoji: '📝' },
    { icon: Calendar, label: 'Attendance', path: '/attendance', color: 'from-orange-500 to-red-500', emoji: '📅' },
    { icon: Calendar, label: 'Events', path: '/events', color: 'from-pink-500 to-rose-500', emoji: '🎉' },
    { icon: Bell, label: 'Announcements', path: '/announcements', color: 'from-yellow-500 to-orange-500', emoji: '📢' },
    { icon: DollarSign, label: 'Fees', path: '/fees', color: 'from-indigo-500 to-purple-500', emoji: '💰' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  return (
    <div 
      className={`${isCollapsed ? 'w-20' : 'w-72'} bg-white bg-opacity-95 backdrop-blur-lg shadow-2xl transition-all duration-300 flex flex-col border-r-4 border-white border-opacity-50`}
    >
      {/* Logo/Header */}
      <div className="p-6 border-b-4 border-purple-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="fun-heading text-xl text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  BrightMinds
                </h1>
                <p className="text-xs text-gray-500 font-semibold">Student Portal</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-purple-100 rounded-full transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-purple-600" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-purple-600" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300
                ${isActive 
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-105` 
                  : 'hover:bg-purple-50 text-gray-700 hover:scale-105'
                }
              `}
            >
              <div className={`flex items-center justify-center w-8 h-8 rounded-full ${isActive ? 'bg-white bg-opacity-20' : 'bg-purple-100'}`}>
                {isCollapsed ? (
                  <span className="text-xl">{item.emoji}</span>
                ) : (
                  <Icon className="w-5 h-5" />
                )}
              </div>
              {!isCollapsed && (
                <span className="font-semibold">{item.label}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t-4 border-purple-200 space-y-2">
        <button
          className={`
            flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 w-full
            hover:bg-gray-100 text-gray-700 hover:scale-105
          `}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100">
            {isCollapsed ? (
              <span className="text-xl">⚙️</span>
            ) : (
              <Settings className="w-5 h-5" />
            )}
          </div>
          {!isCollapsed && <span className="font-semibold">Settings</span>}
        </button>

        <button
          onClick={handleLogout}
          className={`
            flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 w-full
            hover:bg-red-50 text-red-600 hover:scale-105
          `}
        >
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-100">
            {isCollapsed ? (
              <span className="text-xl">👋</span>
            ) : (
              <LogOut className="w-5 h-5" />
            )}
          </div>
          {!isCollapsed && <span className="font-semibold">Logout</span>}
        </button>
      </div>
    </div>
  )
}
