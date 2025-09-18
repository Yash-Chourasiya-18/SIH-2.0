import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, GraduationCap, TrendingUp, Code, Cpu, Wrench, Building, Atom, Calculator, Users, PenTool, Microscope, DollarSign, Clock, Star } from 'lucide-react';

interface CourseMappingProps {
  onBack: () => void;
}

const streamAfter10th = [
  {
    id: 'science-maths',
    name: 'Science with Mathematics',
    icon: Calculator,
    color: 'from-blue-500 to-purple-600',
    description: 'Opens doors to engineering, medical, and pure sciences',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology (optional)'],
    careerPaths: ['Engineering', 'Medicine', 'Research', 'Technology', 'Architecture'],
    topCourses: ['B.Tech', 'MBBS', 'B.Sc', 'B.Arch'],
    eligibility: 'Strong in Math and Science, logical thinking',
    avgSalary: '₹4-50 LPA',
    difficulty: 'High'
  },
  {
    id: 'science-bio',
    name: 'Science with Biology',
    icon: Microscope,
    color: 'from-green-500 to-teal-600',
    description: 'Gateway to medical and life sciences',
    subjects: ['Physics', 'Chemistry', 'Biology', 'Mathematics (optional)'],
    careerPaths: ['Medicine', 'Dentistry', 'Pharmacy', 'Biotechnology', 'Nursing'],
    topCourses: ['MBBS', 'BDS', 'B.Pharma', 'B.Sc Nursing'],
    eligibility: 'Interest in life sciences, helping others',
    avgSalary: '₹3-25 LPA',
    difficulty: 'High'
  },
  {
    id: 'commerce',
    name: 'Commerce',
    icon: TrendingUp,
    color: 'from-orange-500 to-red-600',
    description: 'Foundation for business and finance careers',
    subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics'],
    careerPaths: ['CA', 'Banking', 'Finance', 'Business', 'Economics'],
    topCourses: ['B.Com', 'BBA', 'CA', 'CS'],
    eligibility: 'Interest in business, numbers, economics',
    avgSalary: '₹3-20 LPA',
    difficulty: 'Medium'
  },
  {
    id: 'arts',
    name: 'Arts/Humanities',
    icon: PenTool,
    color: 'from-purple-500 to-pink-600',
    description: 'Diverse opportunities in social sciences and humanities',
    subjects: ['English', 'History', 'Political Science', 'Geography', 'Psychology'],
    careerPaths: ['Civil Services', 'Law', 'Journalism', 'Teaching', 'Social Work'],
    topCourses: ['B.A', 'LLB', 'Mass Communication', 'Social Work'],
    eligibility: 'Strong communication, critical thinking',
    avgSalary: '₹2-15 LPA',
    difficulty: 'Low'
  }
];

const courseData = [
  {
    id: 'bsc',
    name: 'B.Sc.',
    fullName: 'Bachelor of Science',
    color: 'from-[#4dabf7] to-[#69db7c]',
    eligibleStreams: ['Science with Mathematics', 'Science with Biology'],
    avgSalary: '₹3-15 LPA',
    duration: '3 years',
    difficulty: 'Medium',
    roadmap: [
      { 
        type: 'course', 
        title: 'B.Sc. (3 years)', 
        description: 'Core subjects: Physics, Chemistry, Math/Biology',
        icon: BookOpen 
      },
      { 
        type: 'exam', 
        title: 'Competitive Exams', 
        description: 'NET, GATE, Civil Services, Banking',
        icon: TrendingUp 
      },
      { 
        type: 'career', 
        title: 'Career Options', 
        description: 'Scientist, Analyst, Researcher, Teacher',
        icon: Briefcase 
      },
      { 
        type: 'higher', 
        title: 'Higher Studies', 
        description: 'M.Sc., Ph.D., Research Programs',
        icon: GraduationCap 
      }
    ]
  },
  {
    id: 'bcom',
    name: 'B.Com.',
    fullName: 'Bachelor of Commerce',
    color: 'from-[#69db7c] to-[#ffd43b]',
    eligibleStreams: ['Commerce', 'Arts/Humanities'],
    avgSalary: '₹4-18 LPA',
    duration: '3 years',
    difficulty: 'Medium',
    roadmap: [
      { 
        type: 'course', 
        title: 'B.Com. (3 years)', 
        description: 'Accounting, Finance, Business Studies',
        icon: BookOpen 
      },
      { 
        type: 'exam', 
        title: 'Professional Exams', 
        description: 'CA, CS, CMA, Banking Exams',
        icon: TrendingUp 
      },
      { 
        type: 'career', 
        title: 'Career Options', 
        description: 'Accountant, Financial Analyst, Manager',
        icon: Briefcase 
      },
      { 
        type: 'higher', 
        title: 'Higher Studies', 
        description: 'MBA, M.Com., Specialized Diplomas',
        icon: GraduationCap 
      }
    ]
  },
  {
    id: 'ba',
    name: 'B.A.',
    fullName: 'Bachelor of Arts',
    color: 'from-[#ffd43b] to-[#4dabf7]',
    eligibleStreams: ['Arts/Humanities', 'Commerce'],
    avgSalary: '₹3-12 LPA',
    duration: '3 years',
    difficulty: 'Low',
    roadmap: [
      { 
        type: 'course', 
        title: 'B.A. (3 years)', 
        description: 'English, History, Political Science, etc.',
        icon: BookOpen 
      },
      { 
        type: 'exam', 
        title: 'Competitive Exams', 
        description: 'Civil Services, Teaching, Journalism',
        icon: TrendingUp 
      },
      { 
        type: 'career', 
        title: 'Career Options', 
        description: 'IAS, Teacher, Journalist, Lawyer',
        icon: Briefcase 
      },
      { 
        type: 'higher', 
        title: 'Higher Studies', 
        description: 'M.A., Law, Mass Communication',
        icon: GraduationCap 
      }
    ]
  },
  {
    id: 'btech',
    name: 'B.Tech.',
    fullName: 'Bachelor of Technology',
    color: 'from-[#4dabf7] to-[#69db7c]',
    eligibleStreams: ['Science with Mathematics'],
    avgSalary: '₹6-50 LPA',
    duration: '4 years',
    difficulty: 'High',
    roadmap: [
      { 
        type: 'course', 
        title: 'B.Tech. (4 years)', 
        description: 'Engineering specializations',
        icon: BookOpen 
      },
      { 
        type: 'exam', 
        title: 'Entrance & Job Exams', 
        description: 'GATE, Campus Placements, PSU Exams',
        icon: TrendingUp 
      },
      { 
        type: 'career', 
        title: 'Career Options', 
        description: 'Software Engineer, Consultant, Manager',
        icon: Briefcase 
      },
      { 
        type: 'higher', 
        title: 'Higher Studies', 
        description: 'M.Tech., MBA, MS Abroad',
        icon: GraduationCap 
      }
    ]
  }
];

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
  }
];

export function CourseMapping({ onBack }: CourseMappingProps) {
  const [selectedCourse, setSelectedCourse] = useState(courseData[0]);
  const [compareWith, setCompareWith] = useState<typeof courseData[0] | null>(null);
  const [selectedStream, setSelectedStream] = useState(streamAfter10th[0]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={onBack}
              className="w-12 h-12 rounded-2xl hover:bg-white/10 transition-all duration-300"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            <div className="ml-4">
              <h1 className="text-2xl bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                Complete Career Roadmap Explorer
              </h1>
              <p className="text-muted-foreground text-sm">From 10th grade streams to career success</p>
            </div>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-[#69db7c] to-[#ffd43b] rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-white text-lg">🗺️</span>
          </div>
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="streams" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="streams">10th Grade Streams</TabsTrigger>
            <TabsTrigger value="courses">College Courses</TabsTrigger>
            <TabsTrigger value="btech-details">BTech Specializations</TabsTrigger>
          </TabsList>

          {/* 10th Grade Streams */}
          <TabsContent value="streams" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                Choose Your Stream After 10th Grade
              </h2>
              <p className="text-muted-foreground">This decision shapes your college course options and career path</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Stream Selection */}
              <div className="space-y-4">
                {streamAfter10th.map((stream, index) => {
                  const Icon = stream.icon;
                  return (
                    <Card
                      key={stream.id}
                      className={`p-6 border-0 shadow-xl rounded-3xl cursor-pointer transition-all duration-300 group ${
                        selectedStream.id === stream.id 
                          ? 'ring-2 ring-[#4dabf7] scale-105 shadow-2xl bg-gradient-to-r from-[#4dabf7]/5 to-[#69db7c]/5' 
                          : 'hover:scale-102 hover:shadow-2xl'
                      }`}
                      onClick={() => setSelectedStream(stream)}
                    >
                      <div className="flex items-start space-x-5">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stream.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg mb-2">{stream.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{stream.description}</p>
                          <div className="flex flex-wrap gap-2 mb-3">
                            <Badge variant="secondary" className="text-xs">{stream.avgSalary}</Badge>
                            <Badge variant="outline" className="text-xs">{stream.difficulty} difficulty</Badge>
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {stream.subjects.slice(0, 3).map((subject, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs">{subject}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* Stream Details */}
              <div className="space-y-6">
                <Card className="p-6 border-0 shadow-lg rounded-3xl">
                  <h3 className="text-lg mb-4">{selectedStream.name} - Details</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm mb-2">Core Subjects:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedStream.subjects.map((subject, idx) => (
                          <Badge key={idx} variant="secondary" className="text-sm">{subject}</Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm mb-2">Career Paths:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedStream.careerPaths.map((career, idx) => (
                          <Badge key={idx} variant="outline" className="text-sm">{career}</Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm mb-2">Top College Courses:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedStream.topCourses.map((course, idx) => (
                          <Badge key={idx} className="text-sm bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 rounded-2xl">
                      <p className="text-sm"><strong>Who should choose this:</strong></p>
                      <p className="text-sm text-muted-foreground">{selectedStream.eligibility}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="p-3 bg-green-50 rounded-xl text-center">
                        <div className="text-green-600 font-semibold">{selectedStream.avgSalary}</div>
                        <div className="text-xs text-muted-foreground">Average Salary</div>
                      </div>
                      <div className="p-3 bg-orange-50 rounded-xl text-center">
                        <div className="text-orange-600 font-semibold">{selectedStream.difficulty}</div>
                        <div className="text-xs text-muted-foreground">Difficulty Level</div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* College Courses */}
          <TabsContent value="courses" className="space-y-6">

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left: Course List */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                    Choose Your Course
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6">Select a course to explore its career roadmap</p>
                </div>
                
                {courseData.map((course, index) => (
                  <Card
                    key={course.id}
                    className={`p-6 border-0 shadow-xl rounded-3xl cursor-pointer transition-all duration-300 group ${
                      selectedCourse.id === course.id 
                        ? 'ring-2 ring-[#4dabf7] scale-105 shadow-2xl bg-gradient-to-r from-[#4dabf7]/5 to-[#69db7c]/5' 
                        : 'hover:scale-102 hover:shadow-2xl'
                    }`}
                    onClick={() => setSelectedCourse(course)}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-center space-x-5">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${course.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative`}>
                        <BookOpen className="w-8 h-8 text-white" />
                        {selectedCourse.id === course.id && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md">
                            <span className="text-[#4dabf7] text-sm">✓</span>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-lg mb-1 transition-colors duration-300 ${
                          selectedCourse.id === course.id ? 'text-[#4dabf7]' : 'group-hover:text-[#4dabf7]'
                        }`}>
                          {course.name}
                        </h3>
                        <p className="text-muted-foreground group-hover:text-gray-700 transition-colors duration-300 text-sm">
                          {course.fullName}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <Badge variant="secondary" className="text-xs">{course.avgSalary}</Badge>
                          <Badge variant="outline" className="text-xs">{course.duration}</Badge>
                          <Badge variant="outline" className="text-xs">{course.difficulty}</Badge>
                        </div>
                        <div className="mt-2">
                          <p className="text-xs text-muted-foreground">Eligible after: {course.eligibleStreams.join(', ')}</p>
                        </div>
                      </div>
                      <div className={`transition-transform duration-300 ${
                        selectedCourse.id === course.id ? 'rotate-90' : 'group-hover:translate-x-1'
                      }`}>
                        <ArrowRight className="w-5 h-5 text-muted-foreground" />
                      </div>
                    </div>
                  </Card>
                ))}

                {/* Compare button */}
                {!compareWith && (
                  <Button
                    variant="outline"
                    className="w-full h-12 rounded-2xl"
                    onClick={() => setCompareWith(courseData.find(c => c.id !== selectedCourse.id) || courseData[1])}
                  >
                    Compare with Another Course
                  </Button>
                )}
              </div>

              {/* Right: Roadmap */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg">Career Roadmap: {selectedCourse.name}</h2>
                  {compareWith && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setCompareWith(null)}
                    >
                      ✕ Close Compare
                    </Button>
                  )}
                </div>

                {/* Course Details Card */}
                <Card className="p-6 border-0 shadow-lg rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50">
                  <h3 className="text-lg mb-4">{selectedCourse.fullName}</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-green-600" />
                      <span>Salary: {selectedCourse.avgSalary}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span>Duration: {selectedCourse.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-600" />
                      <span>Difficulty: {selectedCourse.difficulty}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4 text-purple-600" />
                      <span>High Demand</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Required Stream:</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.eligibleStreams.map((stream, idx) => (
                        <Badge key={idx} variant="secondary">{stream}</Badge>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Main roadmap */}
                <Card className="p-6 border-0 shadow-lg rounded-3xl">
                  <div className="space-y-6">
                    {selectedCourse.roadmap.map((step, index) => (
                      <div key={index} className="relative">
                        <div className="flex items-start space-x-4">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedCourse.color} flex items-center justify-center flex-shrink-0`}>
                            <step.icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="mb-1">{step.title}</h3>
                            <p className="text-sm text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                        {index < selectedCourse.roadmap.length - 1 && (
                          <div className="absolute left-6 top-12 w-0.5 h-6 bg-gray-200"></div>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Comparison roadmap */}
                {compareWith && (
                  <Card className="p-6 border-0 shadow-lg rounded-3xl border-l-4 border-[#ffd43b]">
                    <h3 className="mb-4">Compare with: {compareWith.name}</h3>
                    <div className="space-y-4">
                      {compareWith.roadmap.map((step, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${compareWith.color} flex items-center justify-center flex-shrink-0`}>
                            <step.icon className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm mb-1">{step.title}</h4>
                            <p className="text-xs text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                )}

                {/* Action buttons */}
                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white h-12 rounded-2xl">
                    Find Colleges for {selectedCourse.name}
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-2xl">
                    Download Career Guide
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* BTech Specializations */}
          <TabsContent value="btech-details" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                BTech Engineering Specializations
              </h2>
              <p className="text-muted-foreground">Detailed breakdown of popular engineering branches</p>
            </div>

            <div className="grid lg:grid-cols-2 xl:grid-cols-2 gap-6">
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
                        <p className="text-sm mb-2">Key Skills:</p>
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
                        <p className="text-sm mb-2">Career Options:</p>
                        <div className="flex flex-wrap gap-1">
                          {branch.careers.slice(0, 2).map((career, careerIndex) => (
                            <Badge key={careerIndex} variant="outline" className="text-xs">
                              {career}
                            </Badge>
                          ))}
                          <Badge variant="outline" className="text-xs">+{branch.careers.length - 2} more</Badge>
                        </div>
                      </div>
                      
                      <div>
                        <p className="text-sm mb-2">Top Companies:</p>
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

            {/* Success Tips for BTech */}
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
                  <h3 className="text-lg">Continuous Learning</h3>
                  <p className="text-gray-600 text-sm">Stay updated with latest technologies and industry trends. Take online courses, attend workshops, and earn certifications.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg">Build Networks</h3>
                  <p className="text-gray-600 text-sm">Connect with professionals, join engineering communities, and maintain relationships with classmates and mentors.</p>
                </div>
                
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-purple-600" />
                  </div>
                  <h3 className="text-lg">Practical Experience</h3>
                  <p className="text-gray-600 text-sm">Gain hands-on experience through internships, projects, and real-world applications of theoretical knowledge.</p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}