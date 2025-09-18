import React from 'react';
import { User, Brain, BookOpen, MapPin, Calendar, Lightbulb, FileText, Users, LogOut, GraduationCap } from 'lucide-react';

interface WebHeaderProps {
  userName: string;
  userType: 'student' | 'parent';
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
}

export function WebHeader({ userName, userType, currentPage, onNavigate, onLogout }: WebHeaderProps) {
  const navItems = userType === 'parent' 
    ? [
        { id: 'parent', label: 'Parent Dashboard', icon: Users },
      ]
    : [
        { id: 'dashboard', label: 'Dashboard', icon: User },
        { id: 'btech-roadmap', label: 'BTech Roadmap', icon: GraduationCap },
        { id: 'aptitude', label: 'Aptitude Test', icon: Brain },
        { id: 'courses', label: 'Course Mapping', icon: BookOpen },
        { id: 'colleges', label: 'Colleges', icon: MapPin },
        { id: 'timeline', label: 'Timeline', icon: Calendar },
        { id: 'recommendations', label: 'AI Insights', icon: Lightbulb },
        { id: 'materials', label: 'Study Hub', icon: FileText },
      ];

  return (
    <header className="bg-white/95 backdrop-blur-lg border-b border-gray-200/50 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-xl bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                CareerPath
              </h1>
              <p className="text-xs text-gray-500">one stop Personalized Career Advisor</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white shadow-md'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Info and Logout */}
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="font-medium text-gray-900">{userName}</p>
              <p className="text-xs text-gray-500 capitalize">{userType} Account</p>
            </div>
            <div className="w-8 h-8 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <button
              onClick={onLogout}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden border-t border-gray-200/50">
          <div className="flex overflow-x-auto py-2 space-x-1 scrollbar-hide">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}