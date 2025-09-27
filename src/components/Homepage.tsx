import React from 'react';
import { Users, Building2, GraduationCap, Settings, ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomepageProps {
  onGetStarted: () => void;
  onNavigate: (view: string) => void;
}

export default function Homepage({ onGetStarted, onNavigate }: HomepageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl lg:text-5xl mb-6 text-primary">
                  Connecting Students, Colleges & Industry
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  NEP 2020 compliant internship platform that bridges the gap between 
                  academic learning and industry experience through structured programs.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={onGetStarted}
                  className="flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('about')}
                >
                  Learn More
                </Button>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>NEP 2020 Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>Government Approved</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1701967341617-14499d8bf8c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTg5NjUyNzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Students studying technology"
                className="rounded-xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Platform Benefits</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed for all stakeholders in the internship ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Student Benefits */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg">Student Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>• Internship search & matching</div>
                  <div>• Digital logbook management</div>
                  <div>• Skill development resources</div>
                  <div>• Academic credit tracking</div>
                </div>
              </CardContent>
            </Card>

            {/* Industry Benefits */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-lg">Industry Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>• Talent acquisition platform</div>
                  <div>• Application management</div>
                  <div>• Performance analytics</div>
                  <div>• Trial project assignments</div>
                </div>
              </CardContent>
            </Card>

            {/* Faculty Role */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg">Faculty Role</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>• Student mentorship tools</div>
                  <div>• Progress monitoring</div>
                  <div>• Evaluation & grading</div>
                  <div>• Credit approval system</div>
                </div>
              </CardContent>
            </Card>

            {/* Admin Role */}
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Settings className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg">Admin Role</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>• System management</div>
                  <div>• User account oversight</div>
                  <div>• NEP compliance tracking</div>
                  <div>• Analytics & reporting</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="mb-4">Platform Impact</h2>
            <p className="text-xl text-muted-foreground">
              Building the future of industry-academia collaboration
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl text-primary mb-2">1000+</div>
              <p className="text-muted-foreground">Internships Posted</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Partner Companies</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <div className="text-3xl text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Educational Institutions</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ready to Start Your Internship Journey?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of students, companies, and educational institutions 
            already using our platform to create meaningful internship experiences.
          </p>
          <Button
            size="lg"
            onClick={onGetStarted}
            className="flex items-center space-x-2 mx-auto"
          >
            <span>Get Started Today</span>
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <GraduationCap className="h-6 w-6" />
                <span className="text-lg">NEP Internship Portal</span>
              </div>
              <p className="text-sm text-primary-foreground/80">
                Bridging academia and industry through structured internship programs.
              </p>
            </div>

            <div>
              <h4 className="mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <button
                  onClick={() => onNavigate('home')}
                  className="block hover:text-primary-foreground/80 transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => onNavigate('about')}
                  className="block hover:text-primary-foreground/80 transition-colors"
                >
                  About
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="block hover:text-primary-foreground/80 transition-colors"
                >
                  Contact
                </button>
              </div>
            </div>

            <div>
              <h4 className="mb-4">Resources</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div>NEP 2020 Guidelines</div>
                <div>Internship Handbook</div>
                <div>Help & Support</div>
                <div>FAQ</div>
              </div>
            </div>

            <div>
              <h4 className="mb-4">Contact Info</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div>+91 1800-XXX-XXXX</div>
                <div>support@nepinternship.gov.in</div>
                <div>Ministry of Education</div>
                <div>Government of India</div>
              </div>
            </div>
          </div>

          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/80">
            <p>&copy; 2024 NEP Internship Portal. All rights reserved. | Privacy Policy | Terms of Service</p>
          </div>
        </div>
      </footer>
    </div>
  );
}