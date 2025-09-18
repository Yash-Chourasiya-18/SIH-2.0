import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ArrowLeft, Search, MapPin, Star, Filter, Map } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CollegeDirectoryProps {
  onBack: () => void;
}

const colleges = [
  {
    id: 1,
    name: 'University of jammu',
    distance: '2.3 km',
    programs: ['B.TECH.', 'MBA.', 'M.TECH..'],
    cutoff: '50%',
    eligibility: '12th Pass',
    rating: 4.5,
    reviews: 245,
    facilities: ['Library', 'Hostel', 'Sports', 'Canteen'],
    fees: '₹15,000/year',
    image: 'https://images.unsplash.com/photo-1538446760948-fa0d91427de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwZWR1Y2F0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNTc2ODIyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 2,
    name: 'University of kashmir',
    distance: '4.1 km',
    programs: ['B.TECH.', 'BBA'],
    cutoff: '70%',
    eligibility: '12th PASS',
    rating: 4.2,
    reviews: 189,
    facilities: ['Library', 'Computer Lab', 'Auditorium'],
    fees: '₹8,000/year',
    image: 'https://images.unsplash.com/photo-1538446760948-fa0d91427de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwZWR1Y2F0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNTc2ODIyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 3,
    name: 'IIT Jammu',
    distance: '5.8 km',
    programs: ['B.TECH.', 'B.Sc.'],
    cutoff: '90%',
    eligibility: '12th Pass',
    rating: 4.7,
    reviews: 312,
    facilities: ['Library', 'Hostel', 'Sports', 'Research Labs'],
    fees: '₹12,000/year',
    image: 'https://images.unsplash.com/photo-1538446760948-fa0d91427de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwZWR1Y2F0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNTc2ODIyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  },
  {
    id: 4,
    name: 'NIT srinager',
    distance: '7.2 km',
    programs: ['B.A.', 'B.Com.', 'B.Sc.'],
    cutoff: '80%',
    eligibility: '12th Pass',
    rating: 4.3,
    reviews: 156,
    facilities: ['Library', 'Sports', 'Cultural Center'],
    fees: '₹10,000/year',
    image: 'https://images.unsplash.com/photo-1538446760948-fa0d91427de7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwZWR1Y2F0aW9uJTIwYnVpbGRpbmd8ZW58MXx8fHwxNTc2ODIyNDR8MA&ixlib=rb-4.1.0&q=80&w=1080'
  }
];

const streams = ['All', 'Arts', 'Science', 'Commerce'];
const distances = ['All', '< 5km', '5-10km', '> 10km'];

export function CollegeDirectory({ onBack }: CollegeDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStream, setSelectedStream] = useState('All');
  const [selectedDistance, setSelectedDistance] = useState('All');
  const [showMapView, setShowMapView] = useState(false);

  const filteredColleges = colleges.filter(college => {
    const matchesSearch = college.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStream = selectedStream === 'All' || 
      college.programs.some(program => {
        if (selectedStream === 'Arts') return program === 'B.A.';
        if (selectedStream === 'Science') return program === 'B.Sc.';
        if (selectedStream === 'Commerce') return program === 'B.Com.' || program === 'BBA';
        return true;
      });
    
    return matchesSearch && matchesStream;
  });

  if (showMapView) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <Button variant="ghost" size="icon" onClick={onBack}>
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <h1 className="ml-4">Map View</h1>
            </div>
            <Button 
              variant="outline" 
              onClick={() => setShowMapView(false)}
              className="rounded-2xl"
            >
              List View
            </Button>
          </div>

          <Card className="h-96 border-0 shadow-lg rounded-3xl overflow-hidden">
            <div className="w-full h-full bg-gradient-to-br from-green-100 to-blue-100 flex items-center justify-center">
              <div className="text-center">
                <Map className="w-12 h-12 mx-auto mb-4 text-[#4dabf7]" />
                <h3 className="mb-2">Interactive Map</h3>
                <p className="text-muted-foreground">Map integration would show college locations here</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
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
                College Finder
              </h1>
              <p className="text-muted-foreground text-sm">Discover the perfect college for your future</p>
            </div>
          </div>
          <Button 
            onClick={() => setShowMapView(true)}
            className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white rounded-2xl px-6 py-3 shadow-lg hover:scale-105 transition-all duration-300"
          >
            <Map className="w-5 h-5 mr-2" />
            Map View
          </Button>
        </div>

        {/* Enhanced Search and filters */}
        <div className="space-y-6 mb-8">
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
              <Search className="text-[#4dabf7] w-5 h-5" />
            </div>
            <Input
              placeholder="Search by location, college name, or pincode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-6 h-14 rounded-3xl border-0 bg-white/95 backdrop-blur-sm shadow-xl text-lg placeholder:text-gray-400 focus:ring-2 focus:ring-[#4dabf7]/20 transition-all duration-300"
            />
            <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
              <div className="w-8 h-8 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] rounded-full flex items-center justify-center">
                <span className="text-white text-sm">🔍</span>
              </div>
            </div>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            <div className="flex gap-2 min-w-fit">
              <span className="text-sm text-muted-foreground whitespace-nowrap self-center">Stream:</span>
              {streams.map((stream) => (
                <Button
                  key={stream}
                  variant={selectedStream === stream ? "default" : "outline"}
                  size="sm"
                  className={`rounded-full whitespace-nowrap ${
                    selectedStream === stream 
                      ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white' 
                      : ''
                  }`}
                  onClick={() => setSelectedStream(stream)}
                >
                  {stream}
                </Button>
              ))}
            </div>
            
            <div className="flex gap-2 min-w-fit">
              <span className="text-sm text-muted-foreground whitespace-nowrap self-center">Distance:</span>
              {distances.map((distance) => (
                <Button
                  key={distance}
                  variant={selectedDistance === distance ? "default" : "outline"}
                  size="sm"
                  className={`rounded-full whitespace-nowrap ${
                    selectedDistance === distance 
                      ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white' 
                      : ''
                  }`}
                  onClick={() => setSelectedDistance(distance)}
                >
                  {distance}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* College cards */}
        <div className="space-y-4">
          {filteredColleges.map((college) => (
            <Card key={college.id} className="border-0 shadow-lg rounded-3xl overflow-hidden">
              <div className="flex">
                <div className="w-24 h-24 flex-shrink-0">
                  <ImageWithFallback
                    src={college.image}
                    alt={college.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg mb-1">{college.name}</h3>
                      <div className="flex items-center text-sm text-muted-foreground mb-2">
                        <MapPin className="w-4 h-4 mr-1" />
                        {college.distance}
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-500 mr-1" />
                      <span className="text-sm">{college.rating}</span>
                      <span className="text-xs text-muted-foreground ml-1">({college.reviews})</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1">
                      {college.programs.map((program) => (
                        <Badge key={program} variant="secondary" className="text-xs">
                          {program}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Cut-off: </span>
                        <span>{college.cutoff}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Fees: </span>
                        <span>{college.fees}</span>
                      </div>
                    </div>

                    <div className="text-sm">
                      <span className="text-muted-foreground">Eligibility: </span>
                      <span>{college.eligibility}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex flex-wrap gap-1">
                        {college.facilities.slice(0, 3).map((facility) => (
                          <span key={facility} className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                            {facility}
                          </span>
                        ))}
                        {college.facilities.length > 3 && (
                          <span className="text-xs text-muted-foreground">
                            +{college.facilities.length - 3} more
                          </span>
                        )}
                      </div>
                      
                      <Button size="sm" className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white rounded-xl">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredColleges.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No colleges found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}