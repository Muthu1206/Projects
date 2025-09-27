import React, { useState } from 'react';
import { Users, Building2, GraduationCap, Settings, Home, Phone, Info } from 'lucide-react';
import Homepage from './components/Homepage';
import StudentDashboard from './components/StudentDashboard';
import IndustryDashboard from './components/IndustryDashboard';
import FacultyDashboard from './components/FacultyDashboard';
import AdminDashboard from './components/AdminDashboard';
import AuthModal from './components/AuthModal';
import { Button } from './components/ui/button';

export type UserRole = 'student' | 'industry' | 'faculty' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

type CurrentView = 'home' | 'dashboard' | 'about' | 'contact';

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<CurrentView>('home');
  const [showAuthModal, setShowAuthModal] = useState(false);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setCurrentView('dashboard');
    setShowAuthModal(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const renderDashboard = () => {
    if (!currentUser) return null;

    switch (currentUser.role) {
      case 'student':
        return <StudentDashboard user={currentUser} onLogout={handleLogout} />;
      case 'industry':
        return <IndustryDashboard user={currentUser} onLogout={handleLogout} />;
      case 'faculty':
        return <FacultyDashboard user={currentUser} onLogout={handleLogout} />;
      case 'admin':
        return <AdminDashboard user={currentUser} onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  const renderContent = () => {
    if (currentView === 'dashboard' && currentUser) {
      return renderDashboard();
    }

    switch (currentView) {
      case 'home':
        return (
          <Homepage 
            onGetStarted={() => setShowAuthModal(true)}
            onNavigate={(view) => setCurrentView(view as CurrentView)}
          />
        );
      case 'about':
        return <AboutPage onNavigate={setCurrentView} />;
      case 'contact':
        return <ContactPage onNavigate={setCurrentView} />;
      default:
        return (
          <Homepage 
            onGetStarted={() => setShowAuthModal(true)}
            onNavigate={(view) => setCurrentView(view as CurrentView)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-8 w-8 text-blue-600" />
                <span className="text-xl text-primary">NEP Internship Portal</span>
              </div>
              
              <div className="hidden md:flex items-center space-x-6">
                <button
                  onClick={() => setCurrentView('home')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    currentView === 'home' ? 'bg-blue-50 text-blue-600' : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </button>
                
                {currentUser && (
                  <button
                    onClick={() => setCurrentView('dashboard')}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                      currentView === 'dashboard' ? 'bg-blue-50 text-blue-600' : 'text-muted-foreground hover:text-primary'
                    }`}
                  >
                    {currentUser.role === 'student' && <Users className="h-4 w-4" />}
                    {currentUser.role === 'industry' && <Building2 className="h-4 w-4" />}
                    {currentUser.role === 'faculty' && <GraduationCap className="h-4 w-4" />}
                    {currentUser.role === 'admin' && <Settings className="h-4 w-4" />}
                    <span>Dashboard</span>
                  </button>
                )}
                
                <button
                  onClick={() => setCurrentView('about')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    currentView === 'about' ? 'bg-blue-50 text-blue-600' : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Info className="h-4 w-4" />
                  <span>About</span>
                </button>
                
                <button
                  onClick={() => setCurrentView('contact')}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                    currentView === 'contact' ? 'bg-blue-50 text-blue-600' : 'text-muted-foreground hover:text-primary'
                  }`}
                >
                  <Phone className="h-4 w-4" />
                  <span>Contact</span>
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {currentUser ? (
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-muted-foreground">
                    Welcome, {currentUser.name}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => setShowAuthModal(true)}
                >
                  Login / Register
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        {renderContent()}
      </main>

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </div>
  );
}

// About Page Component
function AboutPage({ onNavigate }: { onNavigate: (view: CurrentView) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-8">
        <div className="text-center">
          <h1>About NEP 2020 Internship Portal</h1>
          <p className="mt-4 text-muted-foreground">
            Bridging the gap between academia and industry through structured internship programs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h2>NEP 2020 Compliance</h2>
              <p className="mt-2 text-muted-foreground">
                Our platform is designed to align with the National Education Policy 2020 guidelines, 
                ensuring that internship programs meet academic standards and provide meaningful learning experiences.
              </p>
            </div>

            <div>
              <h2>Key Features</h2>
              <ul className="mt-2 space-y-2 text-muted-foreground">
                <li>• Structured internship matching</li>
                <li>• Real-time progress tracking</li>
                <li>• Academic credit integration</li>
                <li>• Industry-academia collaboration</li>
                <li>• Comprehensive evaluation system</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2>For Students</h2>
              <p className="mt-2 text-muted-foreground">
                Find relevant internships, track your progress, maintain digital logbooks, 
                and earn academic credits while gaining industry experience.
              </p>
            </div>

            <div>
              <h2>For Industry</h2>
              <p className="mt-2 text-muted-foreground">
                Access talented students, post internship opportunities, manage applications, 
                and contribute to the next generation of professionals.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={() => onNavigate('home')}
            className="mr-4"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}

// Contact Page Component
function ContactPage({ onNavigate }: { onNavigate: (view: CurrentView) => void }) {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-8">
        <div className="text-center">
          <h1>Contact Us</h1>
          <p className="mt-4 text-muted-foreground">
            Get in touch with our team for support and inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h2>General Information</h2>
              <div className="mt-4 space-y-3">
                <p className="flex items-center space-x-2">
                  <Phone className="h-4 w-4 text-blue-600" />
                  <span>+91 1800-XXX-XXXX</span>
                </p>
                <p className="flex items-center space-x-2">
                  <span className="h-4 w-4 text-blue-600">@</span>
                  <span>support@nepinternship.gov.in</span>
                </p>
              </div>
            </div>

            <div>
              <h2>Support Hours</h2>
              <div className="mt-2 space-y-1 text-muted-foreground">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2>Technical Support</h2>
              <p className="mt-2 text-muted-foreground">
                For technical issues, account problems, or platform-related queries, 
                please reach out to our technical support team.
              </p>
            </div>

            <div>
              <h2>Policy Questions</h2>
              <p className="mt-2 text-muted-foreground">
                For questions related to NEP 2020 guidelines, credit policies, 
                or academic compliance, contact our policy team.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Button
            onClick={() => onNavigate('home')}
            className="mr-4"
          >
            Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}