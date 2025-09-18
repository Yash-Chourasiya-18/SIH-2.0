import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, DollarSign, TrendingUp, Award, Users, BookOpen, Calculator, Clock, Star, GraduationCap, Briefcase, Code, Microscope, PenTool } from 'lucide-react';

interface ParentDashboardProps {
  onBack: () => void;
}

const detailedCourseInfo = [
  {
    course: 'B.Tech (Computer Science)',
    icon: Code,
    color: 'from-blue-500 to-purple-600',
    totalFees: '₹4,00,000',
    duration: '4 years',
    avgSalary: '₹8-50 LPA',
    roi: '500%',
    roiTime: '1.5 years',
    placement: '95%',
    difficulty: 'High',
    streamRequired: 'Science with Mathematics',
    topRecruiters: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys'],
    keySubjects: ['Programming', 'Data Structures', 'AI/ML', 'Web Development'],
    careerOptions: ['Software Engineer', 'Data Scientist', 'AI Engineer', 'Product Manager'],
    higherStudies: ['M.Tech', 'MBA', 'MS abroad', 'PhD'],
    scholarships: [
      { name: 'Merit Scholarship', amount: '₹50,000', eligibility: 'JEE rank under 10,000' },
      { name: 'SC/ST Scholarship', amount: '₹1,00,000', eligibility: 'Category based' },
      { name: 'Girl Child Scholarship', amount: '₹25,000', eligibility: 'Female students' }
    ],
    governmentExams: ['GATE', 'PSU exams', 'Civil Services (Technical)'],
    averagePackageGrowth: ['Fresher: ₹8 LPA', '3 Years: ₹18 LPA', '5 Years: ₹35 LPA', '10 Years: ₹75 LPA']
  },
  {
    course: 'MBBS',
    icon: Microscope,
    color: 'from-green-500 to-teal-600',
    totalFees: '₹15,00,000',
    duration: '5.5 years',
    avgSalary: '₹6-25 LPA',
    roi: '300%',
    roiTime: '3 years',
    placement: '98%',
    difficulty: 'Very High',
    streamRequired: 'Science with Biology',
    topRecruiters: ['AIIMS', 'Apollo', 'Fortis', 'Max Healthcare', 'Government Hospitals'],
    keySubjects: ['Anatomy', 'Physiology', 'Pathology', 'Surgery', 'Medicine'],
    careerOptions: ['Doctor', 'Surgeon', 'Specialist', 'Medical Officer', 'Researcher'],
    higherStudies: ['MD/MS', 'Super Specialization', 'PhD', 'Fellowship'],
    scholarships: [
      { name: 'Merit Scholarship', amount: '₹2,00,000', eligibility: 'NEET rank under 1,000' },
      { name: 'SC/ST Scholarship', amount: '₹5,00,000', eligibility: 'Category based' },
      { name: 'EWS Scholarship', amount: '₹1,00,000', eligibility: 'Income < ₹8 LPA' }
    ],
    governmentExams: ['NEET PG', 'UPSC Medical Officer', 'State PSC Medical'],
    averagePackageGrowth: ['Fresher: ₹6 LPA', '3 Years: ₹12 LPA', '5 Years: ₹25 LPA', '10 Years: ₹50 LPA']
  },
  {
    course: 'B.Com.',
    icon: Calculator,
    color: 'from-orange-500 to-red-600',
    totalFees: '₹60,000',
    duration: '3 years',
    avgSalary: '₹4-18 LPA',
    roi: '400%',
    roiTime: '2 years',
    placement: '85%',
    difficulty: 'Medium',
    streamRequired: 'Commerce, Arts',
    topRecruiters: ['ICICI Bank', 'Deloitte', 'TCS', 'EY', 'KPMG'],
    keySubjects: ['Accounting', 'Finance', 'Business Studies', 'Economics'],
    careerOptions: ['CA', 'Banking', 'Financial Analyst', 'Accountant', 'Business Analyst'],
    higherStudies: ['MBA', 'M.Com', 'CA', 'CS', 'CMA'],
    scholarships: [
      { name: 'Merit Scholarship', amount: '₹15,000', eligibility: '85%+ marks' },
      { name: 'SC/ST Scholarship', amount: '₹30,000', eligibility: 'Category based' },
      { name: 'Minority Scholarship', amount: '₹12,000', eligibility: 'Community based' }
    ],
    governmentExams: ['Banking exams', 'SSC', 'Railway exams', 'State PSC'],
    averagePackageGrowth: ['Fresher: ₹4 LPA', '3 Years: ₹8 LPA', '5 Years: ₹15 LPA', '10 Years: ₹30 LPA']
  },
  {
    course: 'B.A.',
    icon: PenTool,
    color: 'from-purple-500 to-pink-600',
    totalFees: '₹45,000',
    duration: '3 years',
    avgSalary: '₹3-12 LPA',
    roi: '300%',
    roiTime: '2.5 years',
    placement: '75%',
    difficulty: 'Low',
    streamRequired: 'Arts, Commerce',
    topRecruiters: ['Government Departments', 'Media Houses', 'NGOs', 'Schools', 'Law Firms'],
    keySubjects: ['English', 'History', 'Political Science', 'Psychology', 'Sociology'],
    careerOptions: ['IAS/IPS', 'Teacher', 'Journalist', 'Lawyer', 'Social Worker'],
    higherStudies: ['M.A', 'LLB', 'B.Ed', 'Mass Communication', 'Social Work'],
    scholarships: [
      { name: 'Merit Scholarship', amount: '₹10,000', eligibility: '80%+ marks' },
      { name: 'SC/ST Scholarship', amount: '₹25,000', eligibility: 'Category based' },
      { name: 'Girl Child Scholarship', amount: '₹8,000', eligibility: 'Female students' }
    ],
    governmentExams: ['UPSC', 'State PSC', 'Teaching exams', 'Railway exams'],
    averagePackageGrowth: ['Fresher: ₹3 LPA', '3 Years: ₹6 LPA', '5 Years: ₹12 LPA', '10 Years: ₹25 LPA']
  }
];

const courseFinancials = [
  {
    course: 'B.Com.',
    totalFees: '₹45,000',
    duration: '3 years',
    avgSalary: '₹4.5 LPA',
    roi: '300%',
    roiTime: '2 years',
    placement: '85%',
    topRecruiters: ['ICICI Bank', 'Deloitte', 'TCS'],
    scholarships: [
      { name: 'Merit Scholarship', amount: '₹15,000', eligibility: '80%+ marks' },
      { name: 'SC/ST Scholarship', amount: '₹25,000', eligibility: 'Category based' }
    ]
  },
  {
    course: 'B.Sc.',
    totalFees: '₹35,000',
    duration: '3 years',
    avgSalary: '₹3.8 LPA',
    roi: '250%',
    roiTime: '2.5 years',
    placement: '78%',
    topRecruiters: ['Wipro', 'Infosys', 'Government Labs'],
    scholarships: [
      { name: 'Research Scholarship', amount: '₹20,000', eligibility: 'Science aptitude' },
      { name: 'Minority Scholarship', amount: '₹12,000', eligibility: 'Community based' }
    ]
  }
];

const investmentBreakdown = {
  'Year 1': { fees: '₹15,000', books: '₹3,000', misc: '₹2,000', total: '₹20,000' },
  'Year 2': { fees: '₹15,000', books: '₹2,500', misc: '₹2,500', total: '₹20,000' },
  'Year 3': { fees: '₹15,000', books: '₹2,000', misc: '₹3,000', total: '₹20,000' }
};

export function ParentDashboard({ onBack }: ParentDashboardProps) {
  const [selectedCourse, setSelectedCourse] = useState(detailedCourseInfo[0]);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="ml-4">
            <h1>Parent Dashboard</h1>
            <p className="text-sm text-muted-foreground">Complete guide for your child's educational investment planning</p>
          </div>
        </div>

        {/* Tabs for different sections */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="overview">Financial Overview</TabsTrigger>
            <TabsTrigger value="courses">Detailed Course Guide</TabsTrigger>
            <TabsTrigger value="planning">Investment Planning</TabsTrigger>
          </TabsList>

          {/* Financial Overview */}
          <TabsContent value="overview" className="space-y-6">

            {/* ROI Overview */}
            <Card className="p-6 border-0 shadow-lg rounded-3xl mb-6 bg-gradient-to-r from-[#69db7c]/10 to-[#ffd43b]/10">
              <h2 className="text-xl mb-6 text-center">Investment Overview</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#69db7c] to-[#ffd43b] rounded-2xl flex items-center justify-center mb-3">
                    <Calculator className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-1">₹60,000</h3>
                  <p className="text-sm text-muted-foreground">Total Investment (3 years)</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-2xl flex items-center justify-center mb-3">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-1">₹4.5 LPA</h3>
                  <p className="text-sm text-muted-foreground">Expected Starting Salary</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#ffd43b] to-[#4dabf7] rounded-2xl flex items-center justify-center mb-3">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl mb-1">2 Years</h3>
                  <p className="text-sm text-muted-foreground">ROI Payback Period</p>
                </div>
              </div>
            </Card>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Course Comparison */}
              <div className="space-y-4">
                <h2 className="text-lg">Course Financial Comparison</h2>
                {courseFinancials.map((course, index) => (
                  <Card key={index} className="border-0 shadow-lg rounded-3xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-xl">{course.course}</h3>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        ROI: {course.roi}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-muted-foreground">Total Fees: </span>
                        <span>{course.totalFees}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration: </span>
                        <span>{course.duration}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Avg Salary: </span>
                        <span>{course.avgSalary}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Placement: </span>
                        <span>{course.placement}</span>
                      </div>
                    </div>

                    <div className="mb-4">
                      <h4 className="text-sm mb-2">Top Recruiters:</h4>
                      <div className="flex flex-wrap gap-1">
                        {course.topRecruiters.map((recruiter, rIndex) => (
                          <Badge key={rIndex} variant="outline" className="text-xs">
                            {recruiter}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h4 className="text-sm">Available Scholarships:</h4>
                      {course.scholarships.map((scholarship, sIndex) => (
                        <div key={sIndex} className="p-3 bg-gray-50 rounded-2xl">
                          <div className="flex justify-between items-start">
                            <div>
                              <h5 className="text-sm">{scholarship.name}</h5>
                              <p className="text-xs text-muted-foreground">{scholarship.eligibility}</p>
                            </div>
                            <span className="text-sm">{scholarship.amount}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              {/* Investment Breakdown */}
              <div className="space-y-6">
                <h2 className="text-lg">Investment Breakdown (B.Com.)</h2>
                
                <Card className="border-0 shadow-lg rounded-3xl p-6">
                  <h3 className="mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-[#69db7c]" />
                    Year-wise Investment
                  </h3>
                  <div className="space-y-4">
                    {Object.entries(investmentBreakdown).map(([year, costs]) => (
                      <div key={year} className="p-4 bg-gray-50 rounded-2xl">
                        <div className="flex justify-between items-center mb-3">
                          <h4>{year}</h4>
                          <span className="text-lg">{costs.total}</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                          <div>Fees: {costs.fees}</div>
                          <div>Books: {costs.books}</div>
                          <div>Misc: {costs.misc}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* ROI Graph */}
                <Card className="border-0 shadow-lg rounded-3xl p-6">
                  <h3 className="mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-[#4dabf7]" />
                    ROI Timeline
                  </h3>
                  <div className="space-y-4">
                    <div className="relative">
                      <div className="h-32 bg-gradient-to-t from-[#69db7c]/20 to-[#4dabf7]/20 rounded-2xl flex items-end justify-center p-4">
                        <div className="text-center">
                          <div className="text-2xl mb-1">📈</div>
                          <p className="text-sm text-muted-foreground">
                            Investment recovers in 2 years<br/>
                            Total 5-year earnings: ₹22.5 LPA
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="p-3 bg-red-50 rounded-xl text-center">
                        <div className="text-red-600">Investment Phase</div>
                        <div className="text-xs text-muted-foreground">0-3 years</div>
                      </div>
                      <div className="p-3 bg-green-50 rounded-xl text-center">
                        <div className="text-green-600">Returns Phase</div>
                        <div className="text-xs text-muted-foreground">3+ years</div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Action buttons */}
                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-[#69db7c] to-[#ffd43b] text-white h-12 rounded-2xl">
                    <Calculator className="w-4 h-4 mr-2" />
                    Calculate Custom ROI
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-2xl">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Download Financial Guide
                  </Button>
                  <Button variant="outline" className="w-full h-12 rounded-2xl">
                    <Users className="w-4 h-4 mr-2" />
                    Connect with Other Parents
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Detailed Course Guide */}
          <TabsContent value="courses" className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                Complete Course Information Guide
              </h2>
              <p className="text-muted-foreground">Everything you need to know about popular courses</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mb-6">
              {/* Course Selection */}
              <div className="space-y-4">
                <h3 className="text-lg">Select Course</h3>
                {detailedCourseInfo.map((course, index) => {
                  const Icon = course.icon;
                  return (
                    <Card
                      key={index}
                      className={`p-4 border-0 shadow-lg rounded-2xl cursor-pointer transition-all duration-300 ${
                        selectedCourse.course === course.course 
                          ? 'ring-2 ring-[#4dabf7] bg-gradient-to-r from-[#4dabf7]/5 to-[#69db7c]/5' 
                          : 'hover:shadow-xl'
                      }`}
                      onClick={() => setSelectedCourse(course)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${course.color} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-sm">{course.course}</h4>
                          <p className="text-xs text-muted-foreground">{course.avgSalary}</p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* Course Details */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="p-6 border-0 shadow-lg rounded-3xl">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${selectedCourse.color} flex items-center justify-center`}>
                      <selectedCourse.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl">{selectedCourse.course}</h3>
                      <p className="text-muted-foreground">Stream: {selectedCourse.streamRequired}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>Total Fees</span>
                        </span>
                        <span className="font-semibold">{selectedCourse.totalFees}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <Clock className="w-4 h-4" />
                          <span>Duration</span>
                        </span>
                        <span className="font-semibold">{selectedCourse.duration}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <TrendingUp className="w-4 h-4" />
                          <span>Avg Salary</span>
                        </span>
                        <span className="font-semibold text-green-600">{selectedCourse.avgSalary}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <Award className="w-4 h-4" />
                          <span>ROI</span>
                        </span>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          {selectedCourse.roi}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <Star className="w-4 h-4" />
                          <span>Difficulty</span>
                        </span>
                        <Badge variant="outline">{selectedCourse.difficulty}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600 flex items-center space-x-1">
                          <Users className="w-4 h-4" />
                          <span>Placement</span>
                        </span>
                        <span className="font-semibold">{selectedCourse.placement}</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm mb-3">Key Subjects:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.keySubjects.map((subject, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">{subject}</Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm mb-3">Career Options:</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedCourse.careerOptions.map((career, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">{career}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Salary Growth */}
                <Card className="p-6 border-0 shadow-lg rounded-3xl">
                  <h3 className="text-lg mb-4 flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                    Salary Growth Timeline
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedCourse.averagePackageGrowth.map((stage, idx) => (
                      <div key={idx} className="p-3 bg-green-50 rounded-xl text-center">
                        <div className="text-sm font-semibold text-green-600">{stage}</div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Scholarships */}
                <Card className="p-6 border-0 shadow-lg rounded-3xl">
                  <h3 className="text-lg mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-600" />
                    Available Scholarships
                  </h3>
                  <div className="space-y-3">
                    {selectedCourse.scholarships.map((scholarship, idx) => (
                      <div key={idx} className="p-4 bg-yellow-50 rounded-2xl">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="text-sm font-semibold">{scholarship.name}</h4>
                            <p className="text-xs text-muted-foreground">{scholarship.eligibility}</p>
                          </div>
                          <span className="text-sm font-semibold text-yellow-600">{scholarship.amount}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Government Exams & Higher Studies */}
                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="p-6 border-0 shadow-lg rounded-3xl">
                    <h3 className="text-lg mb-4 flex items-center">
                      <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
                      Government Exams
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.governmentExams.map((exam, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">{exam}</Badge>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-6 border-0 shadow-lg rounded-3xl">
                    <h3 className="text-lg mb-4 flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2 text-purple-600" />
                      Higher Studies
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedCourse.higherStudies.map((study, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">{study}</Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* Investment Planning */}
          <TabsContent value="planning" className="space-y-6">

            <div className="text-center mb-8">
              <h2 className="text-xl mb-2 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
                Smart Investment Planning
              </h2>
              <p className="text-muted-foreground">Strategic planning for your child's educational future</p>
            </div>

            {/* Investment Strategies */}
            <div className="grid md:grid-cols-3 gap-6 mb-6">
              <Card className="p-6 border-0 shadow-lg rounded-3xl">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                  <Calculator className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg mb-3">SIP Planning</h3>
                <p className="text-sm text-muted-foreground mb-4">Start investing ₹2,000/month from class 8th to build education corpus</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monthly SIP:</span>
                    <span className="font-semibold">₹2,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4 Years Total:</span>
                    <span className="font-semibold">₹96,000</span>
                  </div>
                  <div className="flex justify-between">
                    <span>With Returns:</span>
                    <span className="font-semibold text-green-600">₹1,20,000</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 shadow-lg rounded-3xl">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg mb-3">Education Loan</h3>
                <p className="text-sm text-muted-foreground mb-4">Government subsidized loans for higher education with low interest</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Interest Rate:</span>
                    <span className="font-semibold">4-7%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max Amount:</span>
                    <span className="font-semibold">₹20 Lakh</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Moratorium:</span>
                    <span className="font-semibold text-green-600">Course + 1 year</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-0 shadow-lg rounded-3xl">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-yellow-600" />
                </div>
                <h3 className="text-lg mb-3">Scholarships</h3>
                <p className="text-sm text-muted-foreground mb-4">Merit and need-based scholarships can cover 50-100% fees</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Merit Based:</span>
                    <span className="font-semibold">Up to 100%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Need Based:</span>
                    <span className="font-semibold">Up to 75%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Category:</span>
                    <span className="font-semibold text-green-600">Special Benefits</span>
                  </div>
                </div>
              </Card>
            </div>

            {/* Investment Calculator */}
            <Card className="p-6 border-0 shadow-lg rounded-3xl bg-gradient-to-r from-blue-50 to-purple-50">
              <h3 className="text-lg mb-6 text-center">Education Investment Calculator</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm mb-4">Investment Options Comparison</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">Direct Payment</span>
                      <span className="text-sm font-semibold">₹4,00,000</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">SIP + Loan</span>
                      <span className="text-sm font-semibold text-green-600">₹2,80,000</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">Scholarship + Loan</span>
                      <span className="text-sm font-semibold text-green-600">₹1,50,000</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm mb-4">ROI Comparison (10 years)</h4>
                  <div className="space-y-3">
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">B.Tech CSE</span>
                      <span className="text-sm font-semibold text-green-600">1200%</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">MBBS</span>
                      <span className="text-sm font-semibold text-green-600">800%</span>
                    </div>
                    <div className="p-3 bg-white rounded-xl flex justify-between items-center">
                      <span className="text-sm">B.Com</span>
                      <span className="text-sm font-semibold text-green-600">500%</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Action buttons */}
            <div className="grid md:grid-cols-3 gap-4">
              <Button className="bg-gradient-to-r from-[#69db7c] to-[#ffd43b] text-white h-12 rounded-2xl">
                <Calculator className="w-4 h-4 mr-2" />
                Calculate Custom Plan
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl">
                <BookOpen className="w-4 h-4 mr-2" />
                Download Guide
              </Button>
              <Button variant="outline" className="h-12 rounded-2xl">
                <Users className="w-4 h-4 mr-2" />
                Connect with Advisor
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        {/* Summary */}
        <Card className="mt-6 p-6 border-0 shadow-lg rounded-3xl bg-gradient-to-r from-[#4dabf7]/10 to-[#69db7c]/10">
          <div className="text-center">
            <h3 className="mb-2">Financial Summary</h3>
            <p className="text-muted-foreground mb-4">
              Investing ₹60,000 in your child's B.Com. education can yield ₹4.5 LPA starting salary 
              with potential to grow to ₹8+ LPA in 5 years.
            </p>
            <div className="flex justify-center gap-4">
              <Badge variant="secondary" className="bg-white/50">Low Risk Investment</Badge>
              <Badge variant="secondary" className="bg-white/50">High ROI Potential</Badge>
              <Badge variant="secondary" className="bg-white/50">Government College</Badge>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}