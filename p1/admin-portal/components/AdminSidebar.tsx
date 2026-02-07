'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardList,
  Calendar,
  DollarSign,
  Bell,
  Settings,
  LogOut,
  BarChart3,
  FileText,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react'

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard', color: 'text-blue-600' },
    { icon: Users, label: 'Students', path: '/students', color: 'text-purple-600' },
    { icon: GraduationCap, label: 'Teachers', path: '/teachers', color: 'text-green-600' },
    { icon: BookOpen, label: 'Classes', path: '/classes', color: 'text-orange-600' },
    { icon: ClipboardList, label: 'Attendance', path: '/attendance', color: 'text-red-600' },
    { icon: FileText, label: 'Grades', path: '/grades', color: 'text-indigo-600' },
    { icon: ClipboardList, label: 'Assignments', path: '/assignments', color: 'text-teal-600' },
    { icon: Bell, label: 'Announcements', path: '/announcements', color: 'text-yellow-600' },
    { icon: Calendar, label: 'Events', path: '/events', color: 'text-pink-600' },
    { icon: DollarSign, label: 'Fees', path: '/fees', color: 'text-emerald-600' },
    { icon: BarChart3, label: 'Reports', path: '/reports', color: 'text-cyan-600' },
  ]

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    router.push('/')
  }

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-64'} bg-white shadow-lg transition-all duration-300 flex flex-col border-r border-gray-200`}>
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">BrightMinds</h1>
                <p className="text-xs text-gray-500">Admin Panel</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-600" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            )}
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.path

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                ${isActive 
                  ? 'bg-blue-50 text-blue-700 font-medium' 
                  : 'text-gray-700 hover:bg-gray-50'
                }
              `}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : item.color}`} />
              {!isCollapsed && (
                <span className="text-sm">{item.label}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200 space-y-1">
        <button
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors w-full text-gray-700 hover:bg-gray-50"
        >
          <Settings className="w-5 h-5 text-gray-600" />
          {!isCollapsed && <span className="text-sm">Settings</span>}
        </button>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors w-full text-red-600 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5" />
          {!isCollapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>
    </div>
  )
}
