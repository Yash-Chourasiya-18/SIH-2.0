import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Target, BookOpen, School, Calendar, Home, Lightbulb, FileText, User } from 'lucide-react';
import type { Screen } from '../App';

interface DashboardProps {
  userName: string;
  onNavigate: (screen: Screen) => void;
}

export function Dashboard({ userName, onNavigate }: DashboardProps) {
  const mainFeatures = [
    {
      icon: Target,
      title: 'Aptitude Quiz',
      description: 'Discover your strengths with our comprehensive assessment',
      color: 'from-[#4dabf7] to-[#69db7c]',
      screen: 'aptitude' as Screen,
      stats: '10 Questions • 15 min'
    },
    {
      icon: BookOpen,
      title: 'Course Mapping',
      description: 'Explore detailed career roadmaps and pathways',
      color: 'from-[#69db7c] to-[#ffd43b]',
      screen: 'courses' as Screen,
      stats: '500+ Careers • Updated Daily'
    },
    {
      icon: School,
      title: 'College Directory',
      description: 'Find and compare colleges nationwide',
      color: 'from-[#ffd43b] to-[#4dabf7]',
      screen: 'colleges' as Screen,
      stats: '1000+ Institutions • Gov Data'
    },
    {
      icon: Calendar,
      title: 'Timeline Tracker',
      description: 'Important dates, deadlines & milestones',
      color: 'from-[#4dabf7] to-[#69db7c]',
      screen: 'timeline' as Screen,
      stats: 'Smart Reminders • Sync Calendar'
    }
  ];

  const quickActions = [
    { icon: Lightbulb, label: 'AI Recommendations', screen: 'recommendations' as Screen, color: 'bg-purple-100 text-purple-600' },
    { icon: FileText, label: 'Study Materials', screen: 'materials' as Screen, color: 'bg-green-100 text-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Top bar */}
      <div className="bg-white/95 backdrop-blur-md shadow-lg border-b border-white/20 p-6">
        <div className="flex items-center justify-between max-w-md mx-auto">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Avatar className="w-12 h-12 border-2 border-white shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-[#4dabf7] to-[#69db7c] text-white text-lg">
                  {userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
            <div>
              <h2 className="text-xl bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                Hi {userName} 👋
              </h2>
              <p className="text-sm text-muted-foreground">Ready to explore your future?</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#ffd43b] to-[#69db7c] rounded-full flex items-center justify-center">
              <span className="text-white text-xs">🎯</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Main content */}
      <div className="p-6 pb-24 max-w-md mx-auto">
        {/* Welcome message */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
            Your Career Journey Starts Here
          </h3>
          <p className="text-muted-foreground">Choose from personalized tools designed just for you</p>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {mainFeatures.map((feature, index) => (
            <Card
              key={index}
              className="p-6 border-0 shadow-xl rounded-3xl cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group relative overflow-hidden"
              onClick={() => onNavigate(feature.screen)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background decoration */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Icon with enhanced styling */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg relative`}>
                <feature.icon className="w-7 h-7 text-white" />
                <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Content */}
              <h3 className="mb-2 group-hover:text-[#4dabf7] transition-colors duration-300">{feature.title}</h3>
              <p className="text-sm text-muted-foreground group-hover:text-gray-700 transition-colors duration-300">{feature.description}</p>
              
              {/* Hover indicator */}
              <div className="absolute bottom-2 right-2 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                <span className="text-xs">→</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Enhanced Progress Card */}
        <Card className="mt-8 p-6 border-0 shadow-xl rounded-3xl bg-gradient-to-r from-[#4dabf7]/5 to-[#69db7c]/5 border border-white/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center space-x-2">
              <span>Your Progress</span>
              <div className="w-6 h-6 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-full flex items-center justify-center">
                <span className="text-white text-xs">📊</span>
              </div>
            </h3>
            <span className="text-2xl">67%</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Profile Completion</span>
              <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full">Complete</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Aptitude Quiz</span>
              <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full">2/3 Done</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Career Exploration</span>
              <span className="text-sm bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Started</span>
            </div>
            
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-[#4dabf7] via-[#69db7c] to-[#ffd43b] h-3 rounded-full w-2/3 shadow-sm relative">
                  <div className="absolute inset-0 bg-white/30 animate-pulse rounded-full"></div>
                </div>
              </div>
              <div className="absolute right-0 top-4 text-xs text-muted-foreground">Keep Going! 🚀</div>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="mt-6 p-6 border-0 shadow-xl rounded-3xl">
          <h3 className="mb-4 flex items-center space-x-2">
            <span>Quick Actions</span>
            <div className="w-6 h-6 bg-gradient-to-br from-[#ffd43b] to-[#4dabf7] rounded-full flex items-center justify-center">
              <span className="text-white text-xs">⚡</span>
            </div>
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-12 rounded-2xl hover:bg-[#4dabf7]/10 transition-colors duration-300">
              📝 Resume Quiz
            </Button>
            <Button variant="outline" className="h-12 rounded-2xl hover:bg-[#69db7c]/10 transition-colors duration-300">
              🔍 Find Colleges
            </Button>
            <Button variant="outline" className="h-12 rounded-2xl hover:bg-[#ffd43b]/10 transition-colors duration-300">
              📚 Study Materials
            </Button>
            <Button variant="outline" className="h-12 rounded-2xl hover:bg-[#4dabf7]/10 transition-colors duration-300">
              💡 Get Tips
            </Button>
          </div>
        </Card>
      </div>

      {/* Enhanced Bottom navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200/50 px-6 py-4 shadow-2xl">
        <div className="flex justify-around max-w-md mx-auto relative">
          {/* Active indicator background */}
          <div className="absolute top-0 w-16 h-1 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] rounded-full transition-all duration-300" />
          
          {bottomNavItems.map((item, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className={`flex flex-col items-center space-y-2 p-3 h-auto rounded-2xl transition-all duration-300 ${
                item.active 
                  ? 'text-[#4dabf7] bg-[#4dabf7]/10 scale-110 shadow-lg' 
                  : 'text-gray-500 hover:text-[#4dabf7] hover:bg-[#4dabf7]/5'
              }`}
              onClick={() => onNavigate(item.screen)}
            >
              <div className={`transition-transform duration-300 ${item.active ? 'scale-110' : ''}`}>
                <item.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs transition-all duration-300 ${
                item.active ? 'font-medium' : ''
              }`}>{item.label}</span>
              {item.active && (
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#4dabf7] rounded-full"></div>
              )}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}