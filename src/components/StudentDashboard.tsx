import React, { useState } from 'react';
import { 
  Search, Filter, MapPin, Clock, Users, BookOpen, FileText, 
  Star, CheckCircle, XCircle, AlertCircle, Plus, Download,
  TrendingUp, Calendar, Award
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Progress } from './ui/progress';
import type { User } from '../App';

interface StudentDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockInternships = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp Solutions',
    location: 'Bangalore, Karnataka',
    duration: '6 months',
    mode: 'Remote',
    stipend: '₹25,000/month',
    skills: ['React', 'JavaScript', 'CSS'],
    description: 'Work on cutting-edge web applications using React and modern frontend technologies.',
    posted: '2 days ago',
    applications: 45
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'Analytics Hub',
    location: 'Mumbai, Maharashtra',
    duration: '4 months',
    mode: 'Hybrid',
    stipend: '₹30,000/month',
    skills: ['Python', 'Machine Learning', 'SQL'],
    description: 'Analyze large datasets and build predictive models for business insights.',
    posted: '1 week ago',
    applications: 78
  },
  {
    id: '3',
    title: 'Digital Marketing Intern',
    company: 'GrowthMax',
    location: 'Delhi, NCR',
    duration: '3 months',
    mode: 'On-site',
    stipend: '₹20,000/month',
    skills: ['Social Media', 'SEO', 'Content Writing'],
    description: 'Create and execute digital marketing campaigns across multiple platforms.',
    posted: '3 days ago',
    applications: 32
  }
];

const mockApplications = [
  {
    id: '1',
    internship: 'Frontend Developer Intern',
    company: 'TechCorp Solutions',
    status: 'shortlisted',
    appliedDate: '2024-09-20',
    lastUpdate: '2024-09-25'
  },
  {
    id: '2',
    internship: 'Data Science Intern',
    company: 'Analytics Hub',
    status: 'applied',
    appliedDate: '2024-09-18',
    lastUpdate: '2024-09-18'
  },
  {
    id: '3',
    internship: 'UX Design Intern',
    company: 'DesignStudio',
    status: 'rejected',
    appliedDate: '2024-09-15',
    lastUpdate: '2024-09-22'
  }
];

const mockLogbookEntries = [
  {
    id: '1',
    date: '2024-09-25',
    task: 'Developed user authentication component',
    hours: 8,
    description: 'Implemented login/signup functionality using React hooks and JWT tokens.',
    mentor: 'John Doe',
    feedback: 'Great progress on the authentication system!'
  },
  {
    id: '2',
    date: '2024-09-24',
    task: 'Code review and bug fixes',
    hours: 6,
    description: 'Reviewed team code and fixed issues in the payment gateway integration.',
    mentor: 'John Doe',
    feedback: 'Good attention to detail in code review.'
  }
];

export default function StudentDashboard({ user, onLogout }: StudentDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterMode, setFilterMode] = useState('all');
  const [newLogEntry, setNewLogEntry] = useState({
    task: '',
    hours: '',
    description: ''
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'applied':
        return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      case 'rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'accepted':
        return <CheckCircle className="h-4 w-4 text-blue-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'shortlisted':
        return 'bg-green-100 text-green-800';
      case 'applied':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'accepted':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const totalCredits = 45;
  const earnedCredits = 12;
  const progressPercentage = (earnedCredits / totalCredits) * 100;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1>Student Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back, {user.name}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-blue-600 border-blue-600">
                Student
              </Badge>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Applications</p>
                  <p className="text-2xl">{mockApplications.length}</p>
                </div>
                <FileText className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Shortlisted</p>
                  <p className="text-2xl">
                    {mockApplications.filter(app => app.status === 'shortlisted').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Credits Earned</p>
                  <p className="text-2xl">{earnedCredits}/{totalCredits}</p>
                </div>
                <Award className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Progress</p>
                  <p className="text-2xl">{Math.round(progressPercentage)}%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="search">Search</TabsTrigger>
            <TabsTrigger value="applications">Applications</TabsTrigger>
            <TabsTrigger value="logbook">Logbook</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Progress Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5" />
                    <span>Credit Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span>Credits Earned</span>
                      <span>{earnedCredits} / {totalCredits}</span>
                    </div>
                    <Progress value={progressPercentage} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      Complete your internship to earn remaining {totalCredits - earnedCredits} credits
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Recent Activity</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <div className="flex-1">
                        <p className="text-sm">Shortlisted for Frontend Developer role</p>
                        <p className="text-xs text-muted-foreground">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <FileText className="h-4 w-4 text-blue-500" />
                      <div className="flex-1">
                        <p className="text-sm">Submitted logbook entry</p>
                        <p className="text-xs text-muted-foreground">1 day ago</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Star className="h-4 w-4 text-yellow-500" />
                      <div className="flex-1">
                        <p className="text-sm">Received mentor feedback</p>
                        <p className="text-xs text-muted-foreground">2 days ago</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="search" className="space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardHeader>
                <CardTitle>Find Internships</CardTitle>
                <CardDescription>
                  Search and filter internship opportunities that match your interests
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search internships..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filterLocation} onValueChange={setFilterLocation}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Locations</SelectItem>
                      <SelectItem value="bangalore">Bangalore</SelectItem>
                      <SelectItem value="mumbai">Mumbai</SelectItem>
                      <SelectItem value="delhi">Delhi</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterMode} onValueChange={setFilterMode}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Mode" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Modes</SelectItem>
                      <SelectItem value="remote">Remote</SelectItem>
                      <SelectItem value="on-site">On-site</SelectItem>
                      <SelectItem value="hybrid">Hybrid</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Internship Listings */}
            <div className="space-y-4">
              {mockInternships.map((internship) => (
                <Card key={internship.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg mb-1">{internship.title}</h3>
                        <p className="text-muted-foreground mb-2">{internship.company}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{internship.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{internship.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{internship.mode}</span>
                          </div>
                        </div>
                        <p className="text-sm mb-3">{internship.description}</p>
                        <div className="flex flex-wrap gap-2 mb-3">
                          {internship.skills.map((skill) => (
                            <Badge key={skill} variant="secondary">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>Posted {internship.posted}</span>
                          <span>{internship.applications} applications</span>
                        </div>
                      </div>
                      <div className="ml-6 text-right">
                        <p className="text-lg mb-3">{internship.stipend}</p>
                        <Button className="w-full">Apply Now</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="applications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Application Tracker</CardTitle>
                <CardDescription>
                  Track the status of your internship applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((application) => (
                    <div
                      key={application.id}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex-1">
                        <h4 className="mb-1">{application.internship}</h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {application.company}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>Applied: {application.appliedDate}</span>
                          <span>Updated: {application.lastUpdate}</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <Badge className={getStatusColor(application.status)}>
                          <div className="flex items-center space-x-1">
                            {getStatusIcon(application.status)}
                            <span className="capitalize">{application.status}</span>
                          </div>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logbook" className="space-y-6">
            {/* Add New Entry */}
            <Card>
              <CardHeader>
                <CardTitle>Add Logbook Entry</CardTitle>
                <CardDescription>
                  Record your daily internship activities and tasks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-2">Task/Activity</label>
                    <Input
                      placeholder="Describe the main task you worked on"
                      value={newLogEntry.task}
                      onChange={(e) => setNewLogEntry(prev => ({ ...prev, task: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Hours Worked</label>
                    <Input
                      type="number"
                      placeholder="8"
                      value={newLogEntry.hours}
                      onChange={(e) => setNewLogEntry(prev => ({ ...prev, hours: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Detailed Description</label>
                    <Textarea
                      placeholder="Provide detailed information about what you accomplished..."
                      value={newLogEntry.description}
                      onChange={(e) => setNewLogEntry(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                    />
                  </div>
                  <Button className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Entry
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Previous Entries */}
            <Card>
              <CardHeader>
                <CardTitle>Previous Entries</CardTitle>
                <CardDescription>
                  Your submitted logbook entries and mentor feedback
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLogbookEntries.map((entry) => (
                    <div key={entry.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="mb-1">{entry.task}</h4>
                          <p className="text-sm text-muted-foreground">
                            {entry.date} • {entry.hours} hours
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export
                        </Button>
                      </div>
                      <p className="text-sm mb-3">{entry.description}</p>
                      {entry.feedback && (
                        <div className="bg-blue-50 p-3 rounded-md">
                          <p className="text-sm text-blue-800">
                            <strong>Mentor Feedback:</strong> {entry.feedback}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BookOpen className="h-5 w-5" />
                    <span>Skill Resources</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">Resume Builder</h4>
                      <p className="text-xs text-muted-foreground">
                        Create professional resumes with our guided templates
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">Communication Skills</h4>
                      <p className="text-xs text-muted-foreground">
                        Improve your professional communication abilities
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">Technical Modules</h4>
                      <p className="text-xs text-muted-foreground">
                        Access industry-specific technical training materials
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Documentation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">Internship Guidelines</h4>
                      <p className="text-xs text-muted-foreground">
                        Complete guide to NEP 2020 internship requirements
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">Credit System</h4>
                      <p className="text-xs text-muted-foreground">
                        Understand how internship credits are calculated
                      </p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <h4 className="text-sm mb-1">FAQ</h4>
                      <p className="text-xs text-muted-foreground">
                        Frequently asked questions and answers
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Profile</CardTitle>
                <CardDescription>
                  Manage your profile information and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-2">Full Name</label>
                      <Input defaultValue={user.name} />
                    </div>
                    <div>
                      <label className="block text-sm mb-2">Email</label>
                      <Input defaultValue={user.email} />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Institution</label>
                    <Input placeholder="Your college/university name" />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Skills</label>
                    <Textarea placeholder="List your skills (separated by commas)" rows={3} />
                  </div>
                  <div>
                    <label className="block text-sm mb-2">Location Preference</label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select preferred location" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bangalore">Bangalore</SelectItem>
                        <SelectItem value="mumbai">Mumbai</SelectItem>
                        <SelectItem value="delhi">Delhi</SelectItem>
                        <SelectItem value="remote">Remote</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Button>Update Profile</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}