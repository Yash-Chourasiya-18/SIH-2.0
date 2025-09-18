import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowLeft, Bell, Calendar, Clock, AlertCircle } from 'lucide-react';

interface TimelineTrackerProps {
  onBack: () => void;
}

const events = [
   {
    id: 1,
    title: 'JEE',
    date: '15 June 2025',
    daysLeft: 3,
    type: 'deadline',
    priority: 'high',
    description: 'Last date to submit JEE applictaion form',
    status: 'upcoming'
  },
  {
    id: 1,
    title: 'B.Sc. Application Deadline',
    date: '15 June 2025',
    daysLeft: 3,
    type: 'deadline',
    priority: 'high',
    description: 'Last date to submit B.Sc. application forms',
    status: 'upcoming'
  },
  {
    id: 2,
    title: 'Scholarship Form Window Opens',
    date: '20 June 2025',
    daysLeft: 8,
    type: 'opportunity',
    priority: 'medium',
    description: 'Merit-based scholarship applications start',
    status: 'upcoming'
  },
  {
    id: 3,
    title: 'DU Entrance Exam',
    date: '25 June 2025',
    daysLeft: 13,
    type: 'exam',
    priority: 'high',
    description: 'Delhi University entrance examination',
    status: 'upcoming'
  },
  {
    id: 4,
    title: 'B.Com. Counseling',
    date: '1 July 2025',
    daysLeft: 19,
    type: 'counseling',
    priority: 'medium',
    description: 'Document verification and seat allocation',
    status: 'upcoming'
  },
  {
    id: 5,
    title: 'Hostel Application',
    date: '5 July 2025',
    daysLeft: 23,
    type: 'application',
    priority: 'low',
    description: 'Government college hostel booking',
    status: 'upcoming'
  },
  {
    id: 6,
    title: 'Class 12 Result',
    date: '5 June 2025',
    daysLeft: -7,
    type: 'result',
    priority: 'high',
    description: 'CBSE Class 12 board results declared',
    status: 'completed'
  }
];

const eventIcons = {
  deadline: AlertCircle,
  opportunity: Bell,
  exam: Clock,
  counseling: Calendar,
  application: Calendar,
  result: Calendar
};

const priorityColors = {
  high: 'from-red-500 to-red-600',
  medium: 'from-[#ffd43b] to-orange-500',
  low: 'from-[#69db7c] to-green-600'
};

const typeColors = {
  deadline: 'bg-red-100 text-red-800',
  opportunity: 'bg-blue-100 text-blue-800',
  exam: 'bg-purple-100 text-purple-800',
  counseling: 'bg-green-100 text-green-800',
  application: 'bg-yellow-100 text-yellow-800',
  result: 'bg-gray-100 text-gray-800'
};

export function TimelineTracker({ onBack }: TimelineTrackerProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const upcomingEvents = events.filter(event => event.status === 'upcoming');
  const completedEvents = events.filter(event => event.status === 'completed');

  const filteredEvents = selectedFilter === 'all' ? events : 
                        selectedFilter === 'upcoming' ? upcomingEvents :
                        completedEvents;

  const getEventIcon = (type: string) => {
    const IconComponent = eventIcons[type as keyof typeof eventIcons] || Calendar;
    return IconComponent;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h1 className="ml-4">Timeline Tracker</h1>
          </div>
          <Button variant="outline" size="icon" className="rounded-full">
            <Bell className="w-4 h-4" />
          </Button>
        </div>

        {/* Summary cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="p-4 border-0 shadow-lg rounded-2xl text-center">
            <div className="text-2xl mb-1">{upcomingEvents.length}</div>
            <div className="text-sm text-muted-foreground">Upcoming</div>
          </Card>
          <Card className="p-4 border-0 shadow-lg rounded-2xl text-center">
            <div className="text-2xl mb-1">
              {upcomingEvents.filter(e => e.priority === 'high').length}
            </div>
            <div className="text-sm text-muted-foreground">High Priority</div>
          </Card>
          <Card className="p-4 border-0 shadow-lg rounded-2xl text-center">
            <div className="text-2xl mb-1">
              {upcomingEvents.filter(e => e.daysLeft <= 7).length}
            </div>
            <div className="text-sm text-muted-foreground">This Week</div>
          </Card>
        </div>

        {/* Filter buttons */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {['all', 'upcoming', 'completed'].map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "outline"}
              size="sm"
              className={`rounded-full whitespace-nowrap ${
                selectedFilter === filter 
                  ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white' 
                  : ''
              }`}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </Button>
          ))}
        </div>

        {/* Calendar view header */}
        <Card className="p-4 border-0 shadow-lg rounded-2xl mb-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg">June 2025</h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="rounded-xl">Previous</Button>
              <Button variant="outline" size="sm" className="rounded-xl">Next</Button>
            </div>
          </div>
        </Card>

        {/* Event timeline */}
        <div className="space-y-4">
          {filteredEvents.map((event, index) => {
            const IconComponent = getEventIcon(event.type);
            const isCompleted = event.status === 'completed';
            
            return (
              <Card 
                key={event.id} 
                className={`border-0 shadow-lg rounded-2xl overflow-hidden ${
                  isCompleted ? 'opacity-60' : ''
                }`}
              >
                <div className="p-4">
                  <div className="flex items-start space-x-4">
                    {/* Icon and priority indicator */}
                    <div className="relative">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${
                        isCompleted ? 'from-gray-400 to-gray-500' : priorityColors[event.priority as keyof typeof priorityColors]
                      } flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      {!isCompleted && event.daysLeft <= 3 && (
                        <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                          <span className="text-xs text-white">!</span>
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className={`text-lg ${isCompleted ? 'line-through' : ''}`}>
                          {event.title}
                        </h3>
                        <Badge 
                          variant="secondary" 
                          className={`ml-2 ${typeColors[event.type as keyof typeof typeColors]}`}
                        >
                          {event.type}
                        </Badge>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">
                        {event.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4 mr-1" />
                            {event.date}
                          </div>
                          {!isCompleted && (
                            <div className={`text-sm px-2 py-1 rounded-full ${
                              event.daysLeft <= 3 ? 'bg-red-100 text-red-800' :
                              event.daysLeft <= 7 ? 'bg-yellow-100 text-yellow-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {event.daysLeft > 0 ? `${event.daysLeft} days left` : 'Today!'}
                            </div>
                          )}
                          {isCompleted && (
                            <div className="text-sm px-2 py-1 rounded-full bg-green-100 text-green-800">
                              Completed
                            </div>
                          )}
                        </div>
                        
                        {!isCompleted && (
                          <Button size="sm" variant="outline" className="rounded-xl">
                            Set Reminder
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No events found for this filter</p>
          </div>
        )}

        {/* Add event button */}
        <Button className="w-full mt-6 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white h-12 rounded-2xl">
          Add Custom Event
        </Button>
      </div>
    </div>
  );
}