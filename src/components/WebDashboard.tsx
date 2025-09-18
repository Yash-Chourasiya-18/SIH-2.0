import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Target, BookOpen, School, Calendar, Lightbulb, FileText, TrendingUp, Award, Users, Clock, GraduationCap, Cpu } from 'lucide-react';
import type { Screen } from '../App';

interface WebDashboardProps {
  userName: String;
  onNavigate: (screen: Screen) => void;
}

export function WebDashboard({ userName, onNavigate }: WebDashboardProps) {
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
    { icon: GraduationCap, label: 'BTech Career Roadmap', screen: 'btech-roadmap' as Screen, color: 'bg-indigo-100 text-indigo-600' },
    { icon: Lightbulb, label: 'AI Recommendations', screen: 'recommendations' as Screen, color: 'bg-purple-100 text-purple-600' },
    { icon: FileText, label: 'Study Materials', screen: 'materials' as Screen, color: 'bg-green-100 text-green-600' }
  ];

  const stats = [
    { icon: TrendingUp, label: 'Progress', value: '67%', color: 'text-green-600' },
    { icon: Award, label: 'Achievements', value: '8', color: 'text-blue-600' },
    { icon: Users, label: 'Peer Rank', value: '#12', color: 'text-purple-600' },
    { icon: Clock, label: 'Study Time', value: '24h', color: 'text-orange-600' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
                <AvatarFallback className="bg-gradient-to-br from-[#4dabf7] to-[#69db7c] text-white text-2xl">
                  {userName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white"></div>
            </div>
            <div>
              <h2 className="text-4xl bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent mb-2">
                Welcome back, {userName}! 👋
              </h2>
              <p className="text-muted-foreground text-lg">Ready to take the next step in your career journey?</p>
              <div className="flex items-center space-x-4 mt-3">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Active Student</span>
                <span className="text-sm text-muted-foreground">Last login: 2 hours ago</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex items-center space-x-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl flex items-center justify-center mb-2 border">
                    <Icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Button
              key={index}
              onClick={() => onNavigate(action.screen)}
              variant="outline"
              className={`h-16 ${action.color} border-0 hover:scale-105 transition-all duration-200 text-lg`}
            >
              <Icon className="w-6 h-6 mr-3" />
              {action.label}
            </Button>
          );
        })}
      </div>

      {/* Main Features Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {mainFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card
              key={index}
              className="p-6 border-0 shadow-lg hover:shadow-xl rounded-2xl cursor-pointer transform transition-all duration-300 hover:scale-105 group relative overflow-hidden bg-white"
              onClick={() => onNavigate(feature.screen)}
            >
              {/* Background decoration */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              {/* Icon with enhanced styling */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              
              {/* Content */}
              <h3 className="text-xl mb-2 group-hover:text-[#4dabf7] transition-colors duration-300">{feature.title}</h3>
              <p className="text-muted-foreground mb-3 group-hover:text-gray-700 transition-colors duration-300">{feature.description}</p>
              <p className="text-sm text-gray-500">{feature.stats}</p>
              
              {/* Hover indicator */}
              <div className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-sm">→</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* BTech Insights */}
      <Card className="p-8 mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 border-0 shadow-lg rounded-3xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl flex items-center space-x-2">
            <GraduationCap className="w-8 h-8 text-indigo-600" />
            <span>BTech Career Insights</span>
          </h2>
          <Button 
            onClick={() => onNavigate('btech-roadmap')}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl hover:shadow-lg transition-all duration-200"
          >
            Explore Roadmap →
          </Button>
        </div>
        
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-3 mx-auto">
              <Cpu className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Computer Science</h3>
            <p className="text-sm text-gray-600">₹6-50 LPA avg salary</p>
            <p className="text-xs text-green-600 font-medium">Very High Demand</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mb-3 mx-auto">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Electronics & Comm</h3>
            <p className="text-sm text-gray-600">₹4-25 LPA avg salary</p>
            <p className="text-xs text-blue-600 font-medium">High Demand</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-3 mx-auto">
              <span className="text-2xl">🔧</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Mechanical Eng</h3>
            <p className="text-sm text-gray-600">₹3-20 LPA avg salary</p>
            <p className="text-xs text-yellow-600 font-medium">Medium Demand</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mb-3 mx-auto">
              <span className="text-2xl">🏗️</span>
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Civil Engineering</h3>
            <p className="text-sm text-gray-600">₹3-15 LPA avg salary</p>
            <p className="text-xs text-orange-600 font-medium">Stable Demand</p>
          </div>
        </div>
      </Card>

      {/* Progress and Recent Activity */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Progress Card */}
        <Card className="p-6 border-0 shadow-lg rounded-2xl bg-gradient-to-r from-[#4dabf7]/5 to-[#69db7c]/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl flex items-center space-x-2">
              <span>Your Progress</span>
              <div className="w-8 h-8 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-full flex items-center justify-center">
                <span className="text-white text-sm">📊</span>
              </div>
            </h3>
            <span className="text-3xl font-bold bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">67%</span>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Profile Completion</span>
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Complete</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Aptitude Quiz</span>
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">2/3 Done</span>
            </div>
            
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Career Exploration</span>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm">Started</span>
            </div>
            
            <div className="mt-6">
              <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                <div className="bg-gradient-to-r from-[#4dabf7] via-[#69db7c] to-[#ffd43b] h-3 rounded-full w-2/3 shadow-sm"></div>
              </div>
            </div>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card className="p-6 border-0 shadow-lg rounded-2xl">
          <h3 className="text-xl mb-6 flex items-center space-x-2">
            <span>Recent Activity</span>
            <div className="w-8 h-8 bg-gradient-to-br from-[#69db7c] to-[#ffd43b] rounded-full flex items-center justify-center">
              <span className="text-white text-sm">⚡</span>
            </div>
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">Completed Aptitude Section 2</p>
                <p className="text-sm text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">Explored Engineering Paths</p>
                <p className="text-sm text-muted-foreground">Yesterday</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <School className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Saved 3 Colleges</p>
                <p className="text-sm text-muted-foreground">2 days ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}