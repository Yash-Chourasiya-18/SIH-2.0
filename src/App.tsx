import React, { useState } from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { WebDashboard } from './components/WebDashboard';
import { WebHeader } from './components/WebHeader';
import { WebLayout } from './components/WebLayout';
import { AptitudeQuiz } from './components/AptitudeQuiz';
import { CourseMapping } from './components/CourseMapping';
import { CollegeDirectory } from './components/CollegeDirectory';
import { TimelineTracker } from './components/TimelineTracker';
import { Recommendations } from './components/Recommendations';
import { StudyMaterials } from './components/StudyMaterials';
import { ParentDashboard } from './components/ParentDashboard';
import { BTechRoadmap } from './components/BTechRoadmap';
import { AIChatbot } from './components/AIChatbot';

export type UserType = 'student' | 'parent' | null;
export type Screen = 'onboarding' | 'dashboard' | 'aptitude' | 'courses' | 'colleges' | 'timeline' | 'recommendations' | 'materials' | 'parent' | 'btech-roadmap';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [userType, setUserType] = useState<UserType>(null);
  const [userName, setUserName] = useState('Alex');

  const handleLogin = (type: UserType) => {
    setUserType(type);
    if (type === 'parent') {
      setCurrentScreen('parent');
    } else {
      setCurrentScreen('dashboard');
    }
  };

  const navigateToScreen = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentScreen('onboarding');
  };

  const renderContent = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <WebDashboard userName={userName} onNavigate={navigateToScreen} />;
      case 'aptitude':
        return <AptitudeQuiz onBack={() => setCurrentScreen('dashboard')} />;
      case 'courses':
        return <CourseMapping onBack={() => setCurrentScreen('dashboard')} />;
      case 'colleges':
        return <CollegeDirectory onBack={() => setCurrentScreen('dashboard')} />;
      case 'timeline':
        return <TimelineTracker onBack={() => setCurrentScreen('dashboard')} />;
      case 'recommendations':
        return <Recommendations onBack={() => setCurrentScreen('dashboard')} />;
      case 'materials':
        return <StudyMaterials onBack={() => setCurrentScreen('dashboard')} />;
      case 'parent':
        return <ParentDashboard onBack={() => setCurrentScreen('onboarding')} />;
      case 'btech-roadmap':
        return <BTechRoadmap onBack={() => setCurrentScreen('dashboard')} />;
      default:
        return <WebDashboard userName={userName} onNavigate={navigateToScreen} />;
    }
  };

  if (currentScreen === 'onboarding') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 font-sans relative overflow-hidden">
        <OnboardingScreen onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 font-sans">
      <WebHeader
        userName={userName}
        userType={userType!}
        currentPage={currentScreen}
        onNavigate={navigateToScreen}
        onLogout={handleLogout}
      />
      <WebLayout>
        {renderContent()}
      </WebLayout>
      <AIChatbot />
    </div>
  );
}