import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface AptitudeQuizProps {
  onBack: () => void;
}

const questions = [
  {
    question: "Do you like solving puzzles?",
    options: [
      { emoji: "😍", text: "Yes", value: 3 },
      { emoji: "🙂", text: "Maybe", value: 2 },
      { emoji: "😐", text: "No", value: 1 }
    ]
  },
  {
    question: "Do you enjoy working with numbers?",
    options: [
      { emoji: "😍", text: "Love it", value: 3 },
      { emoji: "🙂", text: "It's okay", value: 2 },
      { emoji: "😐", text: "Not really", value: 1 }
    ]
  },
  {
    question: "How do you feel about public speaking?",
    options: [
      { emoji: "😍", text: "Exciting", value: 3 },
      { emoji: "🙂", text: "Manageable", value: 2 },
      { emoji: "😰", text: "Scary", value: 1 }
    ]
  },
  {
    question: "Do you like helping others?",
    options: [
      { emoji: "😍", text: "Always", value: 3 },
      { emoji: "🙂", text: "Sometimes", value: 2 },
      { emoji: "😐", text: "Rarely", value: 1 }
    ]
  },
  {
    question: "Are you interested in technology?",
    options: [
      { emoji: "😍", text: "Very much", value: 3 },
      { emoji: "🙂", text: "Somewhat", value: 2 },
      { emoji: "😐", text: "Not really", value: 1 }
    ]
  },
  {
    question: "Do you prefer working alone or in teams?",
    options: [
      { emoji: "👥", text: "Teams", value: 3 },
      { emoji: "🤝", text: "Both", value: 2 },
      { emoji: "👤", text: "Alone", value: 1 }
    ]
  },
  {
    question: "How do you handle stress?",
    options: [
      { emoji: "😎", text: "Very well", value: 3 },
      { emoji: "😊", text: "Okay", value: 2 },
      { emoji: "😰", text: "Poorly", value: 1 }
    ]
  },
  {
    question: "Are you creative?",
    options: [
      { emoji: "🎨", text: "Very", value: 3 },
      { emoji: "✨", text: "Somewhat", value: 2 },
      { emoji: "😐", text: "Not much", value: 1 }
    ]
  },
  {
    question: "Do you like learning new things?",
    options: [
      { emoji: "🤓", text: "Love it", value: 3 },
      { emoji: "📚", text: "Sometimes", value: 2 },
      { emoji: "😑", text: "Prefer routine", value: 1 }
    ]
  },
  {
    question: "Are you detail-oriented?",
    options: [
      { emoji: "🔍", text: "Very much", value: 3 },
      { emoji: "👀", text: "Somewhat", value: 2 },
      { emoji: "🌟", text: "Big picture", value: 1 }
    ]
  }
];

export function AptitudeQuiz({ onBack }: AptitudeQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResults, setShowResults] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (value: number) => {
    setSelectedAnswer(value);
  };

  const handleNext = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...answers];
      newAnswers[currentQuestion] = selectedAnswer;
      setAnswers(newAnswers);
      setSelectedAnswer(null);

      if (currentQuestion + 1 < questions.length) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setShowResults(true);
      }
    }
  };

  const getCareerSuggestion = () => {
    const total = answers.reduce((sum, answer) => sum + answer, 0);
    const average = total / answers.length;

    if (average >= 2.5) {
      return {
        title: "Technology & Innovation",
        description: "You show strong aptitude for technical fields, problem-solving, and innovation.",
        careers: ["Software Engineer", "Data Scientist", "Product Manager", "Researcher"]
      };
    } else if (average >= 2) {
      return {
        title: "Business & Communication",
        description: "You have good people skills and would excel in business-oriented roles.",
        careers: ["Marketing Manager", "Business Analyst", "Teacher", "Consultant"]
      };
    } else {
      return {
        title: "Creative & Arts",
        description: "You have a creative mindset and would thrive in artistic fields.",
        careers: ["Graphic Designer", "Content Writer", "Artist", "Event Planner"]
      };
    }
  };

  if (showResults) {
    const suggestion = getCareerSuggestion();
    
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl mb-4 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
            🎯 Your Aptitude Quiz Results
          </h1>
          <p className="text-muted-foreground text-lg">
            Based on your responses, here's what we discovered about your strengths and potential career paths.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="p-8 border-0 shadow-lg rounded-2xl">
            <div className="text-center mb-6">
              <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-full flex items-center justify-center mb-6">
                <span className="text-3xl">🎯</span>
              </div>
              <h2 className="text-2xl mb-4">{suggestion.title}</h2>
              <p className="text-muted-foreground text-lg">{suggestion.description}</p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Recommended Careers:</h3>
              <div className="grid grid-cols-2 gap-3">
                {suggestion.careers.map((career, index) => (
                  <div key={index} className="p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border">
                    <span className="font-medium">{career}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-8 border-0 shadow-lg rounded-2xl">
            <h3 className="text-xl mb-6">Next Steps</h3>
            <div className="space-y-4">
              <Button 
                className="w-full bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white h-14 rounded-xl text-lg"
                onClick={onBack}
              >
                📚 Explore Course Pathways
              </Button>
              <Button 
                variant="outline" 
                className="w-full h-14 rounded-xl text-lg"
                onClick={() => {
                  setCurrentQuestion(0);
                  setAnswers([]);
                  setSelectedAnswer(null);
                  setShowResults(false);
                }}
              >
                🔄 Retake Quiz
              </Button>
              <div className="p-4 bg-blue-50 rounded-xl">
                <h4 className="font-semibold text-blue-900 mb-2">💡 Pro Tip</h4>
                <p className="text-blue-800 text-sm">
                  Consider taking our course mapping tool to see detailed pathways for your recommended careers.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl mb-4 bg-gradient-to-r from-[#4dabf7] to-[#69db7c] bg-clip-text text-transparent">
          🧠 Discover Your Potential
        </h1>
        <p className="text-muted-foreground text-lg">
          Take our personalized aptitude assessment to understand your strengths and discover career paths that align with your interests.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Progress Section */}
        <div className="lg:col-span-1">
          <Card className="p-6 border-0 shadow-lg rounded-2xl bg-white sticky top-24">
            <h3 className="text-lg mb-4">Quiz Progress</h3>
            <div className="mb-4">
              <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span className="bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white px-2 py-1 rounded-full text-xs">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="relative">
                <Progress value={progress} className="h-3 bg-gray-200" />
                <div className="absolute top-0 left-0 h-3 bg-gradient-to-r from-[#4dabf7] via-[#69db7c] to-[#ffd43b] rounded-full transition-all duration-500"
                     style={{ width: `${progress}%` }}></div>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Completed: {currentQuestion}</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Current: 1</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                <span>Remaining: {questions.length - currentQuestion - 1}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Question Section */}
        <div className="lg:col-span-2">
          {/* Enhanced Question card */}
        <Card className="p-8 border-0 shadow-lg rounded-2xl mb-8 bg-white">
          <div className="text-center mb-8">
            <div className="relative mb-6">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-[#4dabf7] to-[#69db7c] rounded-3xl flex items-center justify-center shadow-xl transform transition-transform duration-300 hover:scale-105">
                <span className="text-3xl">🤔</span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#ffd43b] rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-sm">{currentQuestion + 1}</span>
              </div>
            </div>
            <h2 className="text-xl mb-2 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
              {questions[currentQuestion].question}
            </h2>
            <p className="text-sm text-muted-foreground">Choose the option that best describes you</p>
          </div>

          <div className="space-y-4">
            {questions[currentQuestion].options.map((option, index) => (
              <Button
                key={index}
                variant={selectedAnswer === option.value ? "default" : "outline"}
                className={`w-full h-18 rounded-3xl flex items-center justify-start px-8 transition-all duration-300 group ${
                  selectedAnswer === option.value 
                    ? 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] text-white shadow-xl scale-105 border-transparent' 
                    : 'hover:bg-gradient-to-r hover:from-[#4dabf7]/10 hover:to-[#69db7c]/10 hover:scale-102 hover:shadow-lg'
                }`}
                onClick={() => handleAnswer(option.value)}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mr-4 transition-all duration-300 ${
                  selectedAnswer === option.value 
                    ? 'bg-white/20' 
                    : 'bg-gray-50 group-hover:bg-white'
                }`}>
                  <span className="text-3xl">{option.emoji}</span>
                </div>
                <div className="text-left flex-1">
                  <div className="text-lg">{option.text}</div>
                  {selectedAnswer === option.value && (
                    <div className="text-sm opacity-80">Selected ✓</div>
                  )}
                </div>
                {selectedAnswer === option.value && (
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </div>
                )}
              </Button>
            ))}
          </div>
          </Card>

          {/* Enhanced Next button */}
          <Button
            className={`w-full h-14 rounded-2xl text-white shadow-lg transition-all duration-300 ${
              selectedAnswer === null 
                ? 'bg-gray-300 cursor-not-allowed' 
                : 'bg-gradient-to-r from-[#4dabf7] to-[#69db7c] hover:scale-105 hover:shadow-xl'
            }`}
            onClick={handleNext}
            disabled={selectedAnswer === null}
          >
            <div className="flex items-center justify-center space-x-3">
              <span className="text-lg">
                {currentQuestion + 1 === questions.length ? 'See My Results' : 'Continue'}
              </span>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300 ${
                selectedAnswer !== null ? 'bg-white/20' : 'bg-gray-400'
              }`}>
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
}