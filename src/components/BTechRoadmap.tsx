import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  TrendingUp, 
  Code, 
  Cpu, 
  Wrench, 
  Building, 
  Atom,
  ArrowRight,
  Star,
  Clock,
  DollarSign,
  Users
} from 'lucide-react';

interface BTechRoadmapProps {
  onBack: () => void;
}

export function BTechRoadmap({ onBack }: BTechRoadmapProps) {
  const btechBranches = [
    {
      name: "Computer Science Engineering",
      icon: Code,
      color: "from-blue-500 to-purple-600",
      avgSalary: "₹6-50 LPA",
      demand: "Very High",
      skills: ["Programming", "AI/ML", "Web Development", "Data Science"],
      careers: ["Software Engineer", "Data Scientist", "AI Engineer", "Full Stack Developer"],
      topCompanies: ["Google", "Microsoft", "Amazon", "Netflix"],
      duration: "4 Years",
      difficulty: "High"
    },
    {
      name: "Electronics & Communication",
      icon: Cpu,
      color: "from-green-500 to-teal-600",
      avgSalary: "₹4-25 LPA",
      demand: "High",
      skills: ["Circuit Design", "Embedded Systems", "IoT", "VLSI"],
      careers: ["Hardware Engineer", "Embedded Developer", "VLSI Engineer", "IoT Specialist"],
      topCompanies: ["Intel", "Qualcomm", "Samsung", "ISRO"],
      duration: "4 Years",
      difficulty: "Medium"
    },
    {
      name: "Mechanical Engineering",
      icon: Wrench,
      color: "from-orange-500 to-red-600",
      avgSalary: "₹3-20 LPA",
      demand: "Medium",
      skills: ["CAD/CAM", "Thermodynamics", "Manufacturing", "Robotics"],
      careers: ["Design Engineer", "Manufacturing Engineer", "Automotive Engineer", "Aerospace Engineer"],
      topCompanies: ["Tata Motors", "Boeing", "L&T", "Siemens"],
      duration: "4 Years",
      difficulty: "Medium"
    },
    {
      name: "Civil Engineering",
      icon: Building,
      color: "from-yellow-500 to-orange-600",
      avgSalary: "₹3-15 LPA",
      demand: "Medium",
      skills: ["Structural Design", "Project Management", "AutoCAD", "Construction"],
      careers: ["Civil Engineer", "Project Manager", "Urban Planner", "Structural Engineer"],
      topCompanies: ["L&T", "Godrej", "DLF", "Shapoorji Pallonji"],
      duration: "4 Years",
      difficulty: "Low"
    },
    {
      name: "Chemical Engineering",
      icon: Atom,
      color: "from-purple-500 to-pink-600",
      avgSalary: "₹4-18 LPA",
      demand: "Medium",
      skills: ["Process Design", "Chemical Analysis", "Plant Operations", "Safety"],
      careers: ["Process Engineer", "Plant Manager", "Research Scientist", "Quality Engineer"],
      topCompanies: ["Reliance", "ONGC", "Tata Chemicals", "UPL"],
      duration: "4 Years",
      difficulty: "High"
    }
  ];

  const careerTimeline = [
    {
      phase: "Foundation (Year 1-2)",
      icon: BookOpen,
      color: "bg-blue-100 text-blue-600",
      activities: [
        "Master fundamental concepts",
        "Build strong mathematical foundation",
        "Learn basic programming",
        "Explore different engineering fields"
      ],
      skills: ["Mathematics", "Physics", "Basic Programming", "Communication"]
    },
    {
      phase: "Specialization (Year 3-4)",
      icon: GraduationCap,
      color: "bg-green-100 text-green-600",
      activities: [
        "Focus on core subjects",
        "Work on major projects",
        "Industry internships",
        "Research opportunities"
      ],
      skills: ["Domain Expertise", "Project Management", "Team Work", "Problem Solving"]
    },
    {
      phase: "Career Launch (0-2 Years)",
      icon: Briefcase,
      color: "bg-purple-100 text-purple-600",
      activities: [
        "Entry-level positions",
        "On-the-job training",
        "Professional certifications",
        "Networking & mentorship"
      ],
      skills: ["Industry Knowledge", "Professional Skills", "Leadership", "Innovation"]
    },
    {
      phase: "Growth & Leadership (3+ Years)",
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600",
      activities: [
        "Senior roles & management",
        "Team leadership",
        "Strategic planning",
        "Continuous learning"
      ],
      skills: ["Strategic Thinking", "Team Management", "Business Acumen", "Mentoring"]
    }
  ];

  const jobMarketInsights = [
    {
      sector: "IT & Software",
      growth: "+12%",
      openings: "2.5M+",
      icon: Code,
      color: "text-blue-600"
    },
    {
      sector: "Manufacturing",
      growth: "+8%",
      openings: "1.8M+",
      icon: Wrench,
      color: "text-orange-600"
    },
    {
      sector: "Infrastructure",
      growth: "+6%",
      openings: "1.2M+",
      icon: Building,
      color: "text-yellow-600"
    },
    {
      sector: "Electronics",
      growth: "+10%",
      openings: "900K+",
      icon: Cpu,
      color: "text-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
              BTech Career Roadmap
            </h1>
            <p className="text-gray-600 text-lg">Complete guide to engineering careers and success paths</p>
          </div>
          <Button onClick={onBack} variant="outline" size="lg" className="rounded-2xl">
            ← Back to Dashboard
          </Button>
        </div>

        {/* Job Market Overview */}
        <Card className="p-8 mb-8 bg-gradient-to-r from-blue-50 to-purple-50 border-0 shadow-lg rounded-3xl">
          <h2 className="text-2xl mb-6 flex items-center space-x-2">
            <TrendingUp className="w-8 h-8 text-blue-600" />
            <span>Engineering Job Market 2024</span>
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {jobMarketInsights.map((insight, index) => {
              const Icon = insight.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-4 mx-auto shadow-lg">
                    <Icon className={`w-8 h-8 ${insight.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">{insight.sector}</h3>
                  <div className="space-y-1">
                    <p className="text-2xl font-bold text-green-600">{insight.growth}</p>
                    <p className="text-sm text-gray-600">Growth Rate</p>
                    <p className="text-lg font-semibold text-gray-800">{insight.openings}</p>
                    <p className="text-sm text-gray-600">Job Openings</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* BTech Branches */}
        <div className="mb-8">
          <h2 className="text-2xl mb-6 flex items-center space-x-2">
            <GraduationCap className="w-8 h-8 text-purple-600" />
            <span>Popular BTech Branches</span>
          </h2>
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {btechBranches.map((branch, index) => {
              const Icon = branch.icon;
              return (
                <Card key={index} className="p-6 border-0 shadow-lg rounded-3xl hover:shadow-xl transition-all duration-300 group overflow-hidden">
                  <div className={`w-16 h-16 bg-gradient-to-br ${branch.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">{branch.name}</h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 flex items-center space-x-1">
                        <DollarSign className="w-4 h-4" />
                        <span>Salary Range</span>
                      </span>
                      <span className="font-semibold text-green-600">{branch.avgSalary}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 flex items-center space-x-1">
                        <TrendingUp className="w-4 h-4" />
                        <span>Demand</span>
                      </span>
                      <Badge variant={branch.demand === 'Very High' ? 'default' : branch.demand === 'High' ? 'secondary' : 'outline'}>
                        {branch.demand}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600 flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>Duration</span>
                      </span>
                      <span className="font-semibold">{branch.duration}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Key Skills:</p>
                      <div className="flex flex-wrap gap-1">
                        {branch.skills.slice(0, 3).map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {branch.skills.length > 3 && <Badge variant="outline" className="text-xs">+{branch.skills.length - 3}</Badge>}
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Top Companies:</p>
                      <div className="flex flex-wrap gap-1">
                        {branch.topCompanies.slice(0, 2).map((company, companyIndex) => (
                          <Badge key={companyIndex} variant="outline" className="text-xs">
                            {company}
                          </Badge>
                        ))}
                        <Badge variant="outline" className="text-xs">+{branch.topCompanies.length - 2} more</Badge>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Career Timeline */}
        <div className="mb-8">
          <h2 className="text-2xl mb-6 flex items-center space-x-2">
            <Star className="w-8 h-8 text-yellow-600" />
            <span>Career Development Timeline</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {careerTimeline.map((phase, index) => {
              const Icon = phase.icon;
              return (
                <Card key={index} className="p-6 border-0 shadow-lg rounded-3xl relative overflow-hidden">
                  {index < careerTimeline.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2 z-10">
                      <div className="w-6 h-6 bg-white rounded-full border-2 border-gray-200 flex items-center justify-center">
                        <ArrowRight className="w-3 h-3 text-gray-400" />
                      </div>
                    </div>
                  )}
                  
                  <div className={`w-16 h-16 ${phase.color} rounded-2xl flex items-center justify-center mb-4`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  
                  <h3 className="text-lg mb-4">{phase.phase}</h3>
                  
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Key Activities:</p>
                      <ul className="space-y-1">
                        {phase.activities.map((activity, activityIndex) => (
                          <li key={activityIndex} className="text-sm text-gray-600 flex items-start space-x-1">
                            <span className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0"></span>
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-2">Skills to Develop:</p>
                      <div className="flex flex-wrap gap-1">
                        {phase.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Success Tips */}
        <Card className="p-8 bg-gradient-to-r from-green-50 to-blue-50 border-0 shadow-lg rounded-3xl">
          <h2 className="text-2xl mb-6 flex items-center space-x-2">
            <Star className="w-8 h-8 text-yellow-600" />
            <span>Keys to Engineering Success</span>
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold">Continuous Learning</h3>
              <p className="text-gray-600">Stay updated with latest technologies and industry trends. Take online courses, attend workshops, and earn certifications.</p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold">Build Networks</h3>
              <p className="text-gray-600">Connect with professionals, join engineering communities, and maintain relationships with classmates and mentors.</p>
            </div>
            
            <div className="space-y-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold">Practical Experience</h3>
              <p className="text-gray-600">Gain hands-on experience through internships, projects, and real-world applications of theoretical knowledge.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}