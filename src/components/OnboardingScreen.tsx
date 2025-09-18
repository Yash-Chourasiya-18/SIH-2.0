import React from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { UserCheck, Users, Phone, Sparkles, Target, TrendingUp } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { UserType } from '../App';

interface OnboardingScreenProps {
  onLogin: (userType: UserType) => void;
}

export function OnboardingScreen({ onLogin }: OnboardingScreenProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Enhanced Background with animated elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700" />
        <div className="absolute inset-0 opacity-20 animate-pulse">
          <div className="absolute top-10 left-10 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute top-20 right-20 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-32 left-16 w-2 h-2 bg-white rounded-full"></div>
          <div className="absolute bottom-20 right-12 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-32 left-1/2 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-white rounded-full"></div>
        </div>
      </div>
      
      {/* Floating decoration elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '0s', animationDuration: '3s' }} />
      <div className="absolute top-40 right-16 w-12 h-12 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '1s', animationDuration: '4s' }} />
      <div className="absolute bottom-32 left-20 w-20 h-20 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '2s', animationDuration: '5s' }} />
      
      {/* Main content */}
      <div className="relative z-10 w-full max-w-md mx-auto space-y-8">
        {/* Enhanced Logo and tagline */}
        <div className="text-center space-y-6 animate-fade-in">
          <div className="relative">
            <div className="w-24 h-24 mx-auto bg-white/95 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-2xl flex items-center justify-center relative overflow-hidden">
                <Target className="w-8 h-8 text-white z-10" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
              </div>
            </div>
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#ffd43b] rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="w-3 h-3 text-white" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-white text-4xl mb-2 tracking-tight">
              One <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">Personalized</span>
            </h1>
            <h2 className="text-white text-2xl -mt-2">Career Path Advisor</h2>
            <p className="text-white/90 text-lg font-light">Master BTech & Engineering Careers</p>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mt-4 border border-white/20">
              <p className="text-white/90 text-sm">🎓 500+ BTech Career Paths | 🏛️ 1000+ Colleges | 🤖 AI-Powered Guidance</p>
            </div>
            <div className="flex items-center justify-center space-x-4 text-white/80 text-sm">
              <div className="flex items-center space-x-1">
                <TrendingUp className="w-4 h-4" />
                <span>AI-Powered</span>
              </div>
              <div className="w-1 h-1 bg-white/60 rounded-full" />
              <div className="flex items-center space-x-1">
                <Target className="w-4 h-4" />
                <span>Personalized</span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Illustration */}
        <div className="relative animate-slide-up">
          <Card className="p-8 bg-white/95 backdrop-blur-sm border-0 shadow-2xl rounded-3xl border border-white/20">
            <div className="relative overflow-hidden rounded-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1731419223715-aec6664f9011?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHN0dWRlbnQlMjBzdHVkeWluZyUyMGNvbXB1dGVyJTIwc2NpZW5jZXxlbnwxfHx8fDE3NTc2ODQyMjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Engineering student studying computer science"
                className="w-full h-52 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-600/40 via-transparent to-blue-600/20" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4">
                  <h3 className="text-lg text-gray-800 mb-1">Engineering Excellence</h3>
                  <p className="text-sm text-gray-600">From BTech to Dream Job - Your Complete Roadmap</p>
                  <div className="flex items-center space-x-3 mt-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">CS</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">AI/ML</span>
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs">Data Science</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Enhanced Login buttons */}
        <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <Button
            onClick={() => onLogin('student')}
            className="w-full bg-white/95 backdrop-blur-sm text-[#4dabf7] hover:bg-white hover:scale-105 transition-all duration-300 h-16 rounded-3xl shadow-2xl border border-white/20 group"
          >
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <UserCheck className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg">Student Portal</div>
                <div className="text-xs opacity-60">Discover your path</div>
              </div>
            </div>
          </Button>
          
          <Button
            onClick={() => onLogin('parent')}
            variant="outline"
            className="w-full border-2 border-white/30 text-white hover:bg-white/10 hover:scale-105 transition-all duration-300 h-16 rounded-3xl bg-white/10 backdrop-blur-sm group"
          >
            <div className="flex items-center justify-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <div className="text-lg">Parent Dashboard</div>
                <div className="text-xs opacity-60">Plan & invest wisely</div>
              </div>
            </div>
          </Button>
        </div>

        {/* Enhanced Social login */}
        <div className="text-center space-y-4 animate-slide-up" style={{ animationDelay: '0.6s' }}>
          <div className="flex items-center space-x-4">
            <div className="flex-1 h-px bg-white/30"></div>
            <p className="text-white/80 text-sm">Or continue with</p>
            <div className="flex-1 h-px bg-white/30"></div>
          </div>
          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-2xl border-2 border-white/30 text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 bg-white/10 backdrop-blur-sm"
            >
              <span className="text-xl font-bold">G</span>
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="w-14 h-14 rounded-2xl border-2 border-white/30 text-white hover:bg-white/10 hover:scale-110 transition-all duration-300 bg-white/10 backdrop-blur-sm"
            >
              <Phone className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Trust indicators */}
        <div className="text-center space-y-3 animate-fade-in" style={{ animationDelay: '0.9s' }}>
          <div className="flex items-center justify-center space-x-6 text-white/70 text-sm">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>50K+ Students</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span>100% Free</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}