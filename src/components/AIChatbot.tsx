import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { MessageCircle, Send, X, Bot, User, Sparkles, Lightbulb, BookOpen, Target } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  suggestions?: string[];
}

interface AIChatbotProps {
  className?: string;
}

export function AIChatbot({ className = '' }: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your AI Career Advisor 🚀 I can help you with career guidance, BTech programs, college selection, and study plans. What would you like to explore today?",
      sender: 'bot',
      timestamp: new Date(),
      suggestions: [
        "Tell me about BTech career paths",
        "Which engineering field suits me?",
        "How to prepare for JEE?",
        "Best colleges for Computer Science"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickResponses = {
    'btech': "BTech offers diverse career paths! 🎓\n\n**Popular BTech Branches:**\n• Computer Science & Engineering - Software Development, AI/ML, Data Science\n• Electronics & Communication - Embedded Systems, IoT, Telecom\n• Mechanical Engineering - Automotive, Aerospace, Manufacturing\n• Civil Engineering - Construction, Urban Planning, Infrastructure\n• Chemical Engineering - Process Industries, Pharmaceuticals\n\n**Career Progression:**\n1. **Entry Level (0-2 years)**: Junior Engineer, Trainee\n2. **Mid Level (3-7 years)**: Senior Engineer, Team Lead\n3. **Senior Level (8+ years)**: Manager, Architect, Consultant\n\nWould you like to explore any specific branch in detail?",
    
    'computer science': "Computer Science Engineering is the most sought-after BTech branch! 💻\n\n**Core Areas:**\n• Programming & Software Development\n• Data Structures & Algorithms\n• Database Management Systems\n• Computer Networks & Security\n• Artificial Intelligence & Machine Learning\n\n**Career Opportunities:**\n• Software Engineer at Google, Microsoft, Amazon\n• Data Scientist at Netflix, Uber\n• AI/ML Engineer at OpenAI, DeepMind\n• Cybersecurity Specialist\n• Full-Stack Developer\n• Product Manager\n\n**Salary Range:** ₹3-50 LPA depending on skills and company\n\n**Skills to Develop:**\n• Programming (Python, Java, C++)\n• Web Development (React, Node.js)\n• Cloud Computing (AWS, Azure)\n• Machine Learning frameworks",
    
    'jee preparation': "JEE preparation requires strategic planning! 📚\n\n**Study Timeline (2 Years):**\n\n**Class 11:**\n• Build strong foundation in Physics, Chemistry, Math\n• Complete NCERT thoroughly\n• Start with basic concept books\n• Take regular mock tests\n\n**Class 12:**\n• Intensive practice and revision\n• Solve previous year papers\n• Join test series\n• Focus on weak areas\n\n**Daily Schedule:**\n• 6-8 hours focused study\n• 2-3 hours for school\n• 1 hour for physical activity\n• Adequate sleep (7-8 hours)\n\n**Key Resources:**\n• Physics: HC Verma, DC Pandey\n• Chemistry: NCERT + OP Tandon\n• Mathematics: RD Sharma, Cengage\n\n**Pro Tips:**\n• Consistency is key\n• Solve numericals daily\n• Analyze mistakes in mock tests\n• Stay positive and healthy!",
    
    'engineering fields': "Let me help you choose the right engineering field! 🔧\n\n**Based on Interests:**\n\n**Love Technology & Coding?**\n→ Computer Science, IT, Software Engineering\n\n**Fascinated by Electronics?**\n→ Electronics & Communication, Electrical Engineering\n\n**Enjoy Building & Design?**\n→ Civil, Mechanical, Architecture\n\n**Interested in Innovation?**\n→ Aerospace, Biotechnology, Nanotechnology\n\n**Care about Environment?**\n→ Environmental Engineering, Green Technology\n\n**Quick Assessment:**\n1. What subjects do you enjoy most?\n2. Do you prefer theoretical or practical work?\n3. Are you interested in research or industry?\n4. Do you like working with people or independently?\n\nTake our Aptitude Quiz for personalized recommendations!",
    
    'colleges': "Here are top engineering colleges in India! 🏛️\n\n**IITs (Top Tier):**\n• IIT Bombay, Delhi, Madras, Kanpur, Kharagpur\n• Admission: JEE Advanced\n• Package: ₹10-50+ LPA\n\n**NITs (Premier Institutes):**\n• NIT Trichy, Warangal, Surathkal, Calicut\n• Admission: JEE Main\n• Package: ₹6-25 LPA\n\n**Private Colleges:**\n• BITS Pilani, VIT, Manipal, SRM\n• Good infrastructure and placements\n• Package: ₹4-20 LPA\n\n**State Colleges:**\n• Delhi Technological University\n• Jadavpur University\n• College of Engineering Pune\n\n**Selection Criteria:**\n• NIRF Ranking\n• Placement records\n• Faculty quality\n• Infrastructure\n• Location preferences\n\nUse our College Directory to compare and filter colleges!",
    
    'default': "I understand you're looking for career guidance! Here are some ways I can help:\n\n🎯 **Career Exploration**\n• Discover BTech branches and specializations\n• Understand job roles and responsibilities\n• Learn about emerging fields in technology\n\n📚 **Academic Guidance**\n• JEE preparation strategies\n• Subject-wise study plans\n• Time management tips\n\n🏛️ **College Selection**\n• Compare top engineering colleges\n• Understand admission processes\n• Learn about placement statistics\n\n💡 **Skill Development**\n• Programming languages to learn\n• Internship opportunities\n• Industry certifications\n\nWhat specific area would you like to explore? You can also try our Aptitude Quiz or Course Mapping features!"
  };

  const generateBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('btech') || message.includes('b.tech') || message.includes('engineering career')) {
      return quickResponses['btech'];
    } else if (message.includes('computer science') || message.includes('cse') || message.includes('software')) {
      return quickResponses['computer science'];
    } else if (message.includes('jee') || message.includes('preparation') || message.includes('study plan')) {
      return quickResponses['jee preparation'];
    } else if (message.includes('which field') || message.includes('which branch') || message.includes('choose engineering')) {
      return quickResponses['engineering fields'];
    } else if (message.includes('college') || message.includes('iit') || message.includes('nit')) {
      return quickResponses['colleges'];
    } else {
      return quickResponses['default'];
    }
  };

  const handleSendMessage = async (text?: string) => {
    const messageText = text || inputValue.trim();
    if (!messageText) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(messageText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        suggestions: messageText.toLowerCase().includes('btech') ? [
          "Tell me about Computer Science",
          "Mechanical Engineering scope",
          "How to choose the right branch?",
          "Top engineering colleges"
        ] : undefined
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSendMessage(suggestion);
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 group"
        >
          <MessageCircle className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#ffd43b] rounded-full flex items-center justify-center">
            <Sparkles className="w-3 h-3 text-white" />
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="w-96 h-[500px] flex flex-col shadow-2xl border-0 rounded-2xl overflow-hidden bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-white font-semibold">AI Career Advisor</h3>
                <p className="text-white/80 text-sm">Online • Ready to help</p>
              </div>
            </div>
            <Button
              onClick={() => setIsOpen(false)}
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 h-8 w-8"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className="space-y-2">
                  <div className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start space-x-2 max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        message.sender === 'user' 
                          ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c]' 
                          : 'bg-gray-100'
                      }`}>
                        {message.sender === 'user' ? (
                          <User className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-gray-600" />
                        )}
                      </div>
                      <div className={`rounded-2xl p-3 ${
                        message.sender === 'user' 
                          ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        <div className="whitespace-pre-line text-sm">
                          {message.text}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Suggestions */}
                  {message.suggestions && (
                    <div className="flex flex-wrap gap-2 ml-10">
                      {message.suggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                          variant="outline"
                          size="sm"
                          className="text-xs bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 rounded-full"
                        >
                          {suggestion}
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="bg-gray-100 rounded-2xl p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-4 border-t border-gray-100">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask about careers, colleges, or BTech..."
                className="flex-1 rounded-full border-gray-200 focus:border-[#4dabf7]"
              />
              <Button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim()}
                className="rounded-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] hover:shadow-lg transition-all duration-200"
                size="icon"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Quick Actions */}
            <div className="flex justify-center space-x-2 mt-3">
              <Button
                onClick={() => handleSuggestionClick("Tell me about BTech career paths")}
                variant="ghost"
                size="sm"
                className="text-xs text-gray-500 hover:text-[#4dabf7]"
              >
                <Target className="w-3 h-3 mr-1" />
                Careers
              </Button>
              <Button
                onClick={() => handleSuggestionClick("Best colleges for engineering")}
                variant="ghost"
                size="sm"
                className="text-xs text-gray-500 hover:text-[#4dabf7]"
              >
                <BookOpen className="w-3 h-3 mr-1" />
                Colleges
              </Button>
              <Button
                onClick={() => handleSuggestionClick("How to prepare for JEE?")}
                variant="ghost"
                size="sm"
                className="text-xs text-gray-500 hover:text-[#4dabf7]"
              >
                <Lightbulb className="w-3 h-3 mr-1" />
                JEE Tips
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
}