import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, Zap, GraduationCap, School, TrendingUp, BookOpen, Star } from 'lucide-react';

interface RecommendationsProps {
  onBack: () => void;
}

const recommendations = [
  {
    id: 1,
    type: 'course',
    title: 'B.Com. - Perfect Match',
    description: 'Fits your interest in numbers and business. High job prospects in banking and finance.',
    icon: GraduationCap,
    match: 95,
    color: 'from-[#69db7c] to-[#ffd43b]',
    reasons: ['Strong in Mathematics', 'Interest in Business', 'Good Communication Skills'],
    action: 'Explore Course Details'
  },
  {
    id: 2,
    type: 'college',
    title: 'XYZ Government College',
    description: 'Nearby location with excellent facilities. Meets your eligibility criteria.',
    icon: School,
    match: 88,
    color: 'from-[#4dabf7] to-[#69db7c]',
    reasons: ['Within 5km radius', 'Affordable fees', 'Good placement record'],
    action: 'View College Details'
  },
  {
    id: 3,
    type: 'career',
    title: 'Banking Sector Career Path',
    description: 'High growth potential with stable income. Multiple entry points available.',
    icon: TrendingUp,
    match: 92,
    color: 'from-[#ffd43b] to-[#4dabf7]',
    reasons: ['Growing industry', 'Government job security', 'Good work-life balance'],
    action: 'Explore Career Path'
  },
  {
    id: 4,
    type: 'resource',
    title: 'Free Tally E-book',
    description: 'Master accounting software skills. Essential for commerce students.',
    icon: BookOpen,
    match: 85,
    color: 'from-[#4dabf7] to-[#69db7c]',
    reasons: ['Industry relevant', 'Free resource', 'Skill development'],
    action: 'Download Now'
  }
];

const typeLabels = {
  course: 'Course',
  college: 'College',
  career: 'Career Path',
  resource: 'Study Material'
};

const typeColors = {
  course: 'bg-blue-100 text-blue-800',
  college: 'bg-green-100 text-green-800',
  career: 'bg-purple-100 text-purple-800',
  resource: 'bg-yellow-100 text-yellow-800'
};

export function Recommendations({ onBack }: RecommendationsProps) {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="ml-4">
            <h1 className="flex items-center">
              Recommendations
              <Zap className="w-5 h-5 ml-2 text-[#ffd43b]" />
            </h1>
            <p className="text-sm text-muted-foreground">AI-powered suggestions for you</p>
          </div>
        </div>

        {/* Summary card */}
        <Card className="p-6 border-0 shadow-lg rounded-3xl mb-6 bg-gradient-to-r from-[#4dabf7]/10 to-[#69db7c]/10">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg mb-2">Personalized for Alex</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Based on your aptitude quiz results, interests, and location preferences.
              </p>
              <div className="flex gap-2">
                <Badge variant="secondary" className="bg-white/50">Math Aptitude: Strong</Badge>
                <Badge variant="secondary" className="bg-white/50">Location: Delhi</Badge>
              </div>
            </div>
          </div>
        </Card>

        {/* Recommendations list */}
        <div className="space-y-6">
          {recommendations.map((rec, index) => (
            <Card key={rec.id} className="border-0 shadow-lg rounded-3xl overflow-hidden">
              <div className="p-6">
                <div className="flex items-start space-x-4">
                  {/* Icon and match score */}
                  <div className="relative">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${rec.color} flex items-center justify-center`}>
                      <rec.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-xs text-[#4dabf7]">{rec.match}%</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg">{rec.title}</h3>
                          <Badge 
                            variant="secondary" 
                            className={typeColors[rec.type as keyof typeof typeColors]}
                          >
                            {typeLabels[rec.type as keyof typeof typeLabels]}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{rec.description}</p>
                      </div>
                    </div>

                    {/* Match reasons */}
                    <div className="mb-4">
                      <h4 className="text-sm mb-2 flex items-center">
                        <Star className="w-4 h-4 mr-1 text-[#ffd43b]" />
                        Why this matches you:
                      </h4>
                      <div className="space-y-1">
                        {rec.reasons.map((reason, reasonIndex) => (
                          <div key={reasonIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-[#69db7c] rounded-full mr-2"></div>
                            {reason}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action button */}
                    <Button 
                      className={`w-full bg-gradient-to-r ${rec.color} text-white h-10 rounded-xl`}
                    >
                      {rec.action}
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Refresh recommendations */}
        <Card className="mt-6 p-6 border-0 shadow-lg rounded-3xl text-center">
          <div className="space-y-4">
            <div className="w-12 h-12 mx-auto bg-gray-100 rounded-2xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-[#4dabf7]" />
            </div>
            <div>
              <h3 className="mb-2">Get More Recommendations</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Update your preferences or complete more quizzes to get better suggestions.
              </p>
              <div className="space-y-2">
                <Button 
                  variant="outline" 
                  className="w-full h-10 rounded-xl"
                >
                  Update Preferences
                </Button>
                <Button 
                  className="w-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white h-10 rounded-xl"
                >
                  Take Interest Quiz
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Feedback section */}
        <Card className="mt-6 p-4 border-0 shadow-lg rounded-2xl">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">How helpful are these recommendations?</p>
            <div className="flex justify-center space-x-2">
              {[1, 2, 3, 4, 5].map((rating) => (
                <Button
                  key={rating}
                  variant="outline"
                  size="sm"
                  className="w-8 h-8 rounded-full p-0 hover:bg-[#ffd43b] hover:text-white"
                >
                  <Star className="w-4 h-4" />
                </Button>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}