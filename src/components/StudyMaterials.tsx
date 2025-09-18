import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ArrowLeft, Download, Play, BookOpen, Video, Award, CheckCircle, Clock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface StudyMaterialsProps {
  onBack: () => void;
}

const ebooks = [
  {
    id: 1,
    title: 'Complete Guide to B.Com',
    description: 'Comprehensive guide covering all aspects of commerce education',
    size: '2.3 MB',
    pages: 145,
    rating: 4.5,
    downloads: 1250,
    offline: true,
    image: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Tally ERP 9 Mastery',
    description: 'Learn accounting software from basics to advanced',
    size: '1.8 MB',
    pages: 98,
    rating: 4.7,
    downloads: 890,
    offline: false,
    image: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Banking Exam Preparation',
    description: 'Complete preparation guide for banking sector exams',
    size: '3.1 MB',
    pages: 220,
    rating: 4.3,
    downloads: 2100,
    offline: true,
    image: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const videoCourses = [
  {
    id: 1,
    title: 'Financial Accounting Fundamentals',
    instructor: 'Prof. Rajesh Kumar',
    duration: '12 hours',
    lessons: 24,
    rating: 4.6,
    students: 3400,
    price: 'Free',
    thumbnail: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    title: 'Excel for Business Analytics',
    instructor: 'Dr. Priya Sharma',
    duration: '8 hours',
    lessons: 16,
    rating: 4.8,
    students: 2100,
    price: 'Free',
    thumbnail: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    title: 'Business Communication Skills',
    instructor: 'Ms. Anita Verma',
    duration: '6 hours',
    lessons: 12,
    rating: 4.4,
    students: 1800,
    price: 'Free',
    thumbnail: 'https://images.unsplash.com/photo-1727790632675-204d26c2326c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzU3NjgyMjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const skillAddons = [
  {
    id: 1,
    title: 'Digital Marketing Certificate',
    provider: 'Google',
    duration: '40 hours',
    difficulty: 'Beginner',
    certificate: true,
    rating: 4.7,
    students: 5600,
    skills: ['SEO', 'Social Media', 'Analytics']
  },
  {
    id: 2,
    title: 'Data Analysis with Python',
    provider: 'Coursera',
    duration: '32 hours',
    difficulty: 'Intermediate',
    certificate: true,
    rating: 4.5,
    students: 2800,
    skills: ['Python', 'Data Analysis', 'Visualization']
  },
  {
    id: 3,
    title: 'Project Management Basics',
    provider: 'Udemy',
    duration: '20 hours',
    difficulty: 'Beginner',
    certificate: false,
    rating: 4.3,
    students: 1900,
    skills: ['Planning', 'Leadership', 'Communication']
  }
];

export function StudyMaterials({ onBack }: StudyMaterialsProps) {
  const [downloadedItems, setDownloadedItems] = useState<number[]>([1, 3]);

  const handleDownload = (id: number) => {
    setDownloadedItems([...downloadedItems, id]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="ml-4">Study Materials & Resources</h1>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="ebooks" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 h-12 rounded-2xl">
            <TabsTrigger value="ebooks" className="rounded-xl">
              <BookOpen className="w-4 h-4 mr-2" />
              E-Books
            </TabsTrigger>
            <TabsTrigger value="videos" className="rounded-xl">
              <Video className="w-4 h-4 mr-2" />
              Video Courses
            </TabsTrigger>
            <TabsTrigger value="skills" className="rounded-xl">
              <Award className="w-4 h-4 mr-2" />
              Skill Add-ons
            </TabsTrigger>
          </TabsList>

          {/* E-Books Tab */}
          <TabsContent value="ebooks" className="space-y-4">
            {ebooks.map((book) => (
              <Card key={book.id} className="border-0 shadow-lg rounded-3xl overflow-hidden">
                <div className="flex">
                  <div className="w-24 h-32 flex-shrink-0">
                    <ImageWithFallback
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg mb-1">{book.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{book.description}</p>
                      </div>
                      {book.offline && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          Available Offline ✅
                        </Badge>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                      <div>Size: {book.size}</div>
                      <div>Pages: {book.pages}</div>
                      <div>Rating: ⭐ {book.rating}</div>
                      <div>Downloads: {book.downloads}</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <BookOpen className="w-4 h-4 text-[#4dabf7]" />
                        <span className="text-sm">PDF Format</span>
                      </div>
                      
                      {downloadedItems.includes(book.id) ? (
                        <Button variant="outline" className="rounded-xl" disabled>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Downloaded
                        </Button>
                      ) : (
                        <Button 
                          className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white rounded-xl"
                          onClick={() => handleDownload(book.id)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Video Courses Tab */}
          <TabsContent value="videos" className="space-y-4">
            {videoCourses.map((course) => (
              <Card key={course.id} className="border-0 shadow-lg rounded-3xl overflow-hidden">
                <div className="flex">
                  <div className="w-32 h-24 flex-shrink-0 relative">
                    <ImageWithFallback
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  <div className="flex-1 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg mb-1">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">by {course.instructor}</p>
                      </div>
                      <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                        {course.price}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {course.duration}
                      </div>
                      <div>Lessons: {course.lessons}</div>
                      <div>Rating: ⭐ {course.rating}</div>
                      <div>Students: {course.students}</div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Video className="w-4 h-4 text-[#4dabf7]" />
                        <span className="text-sm">HD Video</span>
                      </div>
                      
                      <Button className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white rounded-xl">
                        <Play className="w-4 h-4 mr-2" />
                        Start Course
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Skill Add-ons Tab */}
          <TabsContent value="skills" className="space-y-4">
            {skillAddons.map((skill) => (
              <Card key={skill.id} className="border-0 shadow-lg rounded-3xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg">{skill.title}</h3>
                      {skill.certificate && (
                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                          <Award className="w-3 h-3 mr-1" />
                          Certificate
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">by {skill.provider}</p>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={
                      skill.difficulty === 'Beginner' ? 'border-green-500 text-green-700' :
                      skill.difficulty === 'Intermediate' ? 'border-yellow-500 text-yellow-700' :
                      'border-red-500 text-red-700'
                    }
                  >
                    {skill.difficulty}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {skill.duration}
                  </div>
                  <div>Rating: ⭐ {skill.rating}</div>
                  <div>Students: {skill.students}</div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm mb-2">Skills you'll learn:</h4>
                  <div className="flex flex-wrap gap-2">
                    {skill.skills.map((skillName, index) => (
                      <Badge key={index} variant="secondary" className="bg-gray-100">
                        {skillName}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white h-10 rounded-xl">
                  Enroll Now
                </Button>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Download summary */}
        <Card className="mt-6 p-6 border-0 shadow-lg rounded-3xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="mb-1">Downloaded Resources</h3>
              <p className="text-sm text-muted-foreground">
                {downloadedItems.length} items available offline
              </p>
            </div>
            <Button variant="outline" className="rounded-xl">
              Manage Downloads
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}