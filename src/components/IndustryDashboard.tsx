import React, { useState } from 'react';
import { 
  Plus, Users, Eye, Check, X, TrendingUp, FileText, 
  Upload, Download, Star, Calendar, MapPin, Clock,
  Building2, BarChart3, Settings, Search
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import type { User } from '../App';

interface IndustryDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockInternships = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    status: 'active',
    posted: '2024-09-20',
    applications: 45,
    shortlisted: 8,
    hired: 2,
    duration: '6 months',
    stipend: '₹25,000/month',
    mode: 'Remote'
  },
  {
    id: '2',
    title: 'Data Science Intern',
    status: 'active',
    posted: '2024-09-15',
    applications: 78,
    shortlisted: 12,
    hired: 3,
    duration: '4 months',
    stipend: '₹30,000/month',
    mode: 'Hybrid'
  },
  {
    id: '3',
    title: 'Marketing Intern',
    status: 'closed',
    posted: '2024-09-10',
    applications: 32,
    shortlisted: 5,
    hired: 1,
    duration: '3 months',
    stipend: '₹20,000/month',
    mode: 'On-site'
  }
];

const mockApplicants = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@student.edu',
    institution: 'IIT Delhi',
    skills: ['React', 'JavaScript', 'Node.js'],
    experience: '2 internships completed',
    appliedFor: 'Frontend Developer Intern',
    appliedDate: '2024-09-22',
    status: 'applied',
    rating: 4.5,
    resumeUrl: '#'
  },
  {
    id: '2',
    name: 'Rohit Kumar',
    email: 'rohit.kumar@college.edu',
    institution: 'NIT Bangalore',
    skills: ['Python', 'Machine Learning', 'SQL'],
    experience: '1 internship completed',
    appliedFor: 'Data Science Intern',
    appliedDate: '2024-09-21',
    status: 'shortlisted',
    rating: 4.2,
    resumeUrl: '#'
  },
  {
    id: '3',
    name: 'Anita Singh',
    email: 'anita.singh@university.edu',
    institution: 'Delhi University',
    skills: ['Social Media', 'Content Writing', 'SEO'],
    experience: 'Fresher',
    appliedFor: 'Marketing Intern',
    appliedDate: '2024-09-20',
    status: 'hired',
    rating: 4.8,
    resumeUrl: '#'
  }
];

const mockCurrentInterns = [
  {
    id: '1',
    name: 'Rajesh Patel',
    position: 'Frontend Developer Intern',
    startDate: '2024-08-15',
    progress: 75,
    tasksCompleted: 12,
    totalTasks: 16,
    lastSubmission: '2024-09-25',
    mentor: 'John Doe'
  },
  {
    id: '2',
    name: 'Sneha Gupta',
    position: 'Data Science Intern',
    startDate: '2024-09-01',
    progress: 40,
    tasksCompleted: 6,
    totalTasks: 15,
    lastSubmission: '2024-09-24',
    mentor: 'Sarah Wilson'
  }
];

export default function IndustryDashboard({ user, onLogout }: IndustryDashboardProps) {
  const [newInternship, setNewInternship] = useState({
    title: '',
    description: '',
    duration: '',
    stipend: '',
    mode: '',
    skills: '',
    requirements: ''
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-100 text-blue-800';
      case 'shortlisted':
        return 'bg-yellow-100 text-yellow-800';
      case 'hired':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = (applicantId: string, newStatus: string) => {
    // Handle status change logic here
    console.log(`Changing applicant ${applicantId} status to ${newStatus}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1>Industry Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back, {user.name}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-green-600 border-green-600">
                Industry Partner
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
                  <p className="text-sm text-muted-foreground">Active Internships</p>
                  <p className="text-2xl">
                    {mockInternships.filter(i => i.status === 'active').length}
                  </p>
                </div>
                <Building2 className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Applications</p>
                  <p className="text-2xl">
                    {mockInternships.reduce((total, internship) => total + internship.applications, 0)}
                  </p>
                </div>
                <Users className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Current Interns</p>
                  <p className="text-2xl">{mockCurrentInterns.length}</p>
                </div>
                <Star className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completion Rate</p>
                  <p className="text-2xl">87%</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="post">Post Internship</TabsTrigger>
            <TabsTrigger value="applicants">Applicants</TabsTrigger>
            <TabsTrigger value="manage">Manage Interns</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Recent Internships */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Building2 className="h-5 w-5" />
                    <span>Recent Internships</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockInternships.slice(0, 3).map((internship) => (
                      <div key={internship.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="text-sm">{internship.title}</h4>
                          <p className="text-xs text-muted-foreground">
                            {internship.applications} applications • Posted {internship.posted}
                          </p>
                        </div>
                        <Badge variant={internship.status === 'active' ? 'default' : 'secondary'}>
                          {internship.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Current Interns Progress */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Users className="h-5 w-5" />
                    <span>Current Interns</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockCurrentInterns.map((intern) => (
                      <div key={intern.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="text-sm">{intern.name}</h4>
                            <p className="text-xs text-muted-foreground">{intern.position}</p>
                          </div>
                          <span className="text-sm">{intern.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${intern.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="post" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Post New Internship</CardTitle>
                <CardDescription>
                  Create a new internship opportunity for students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="title">Internship Title</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Frontend Developer Intern"
                        value={newInternship.title}
                        onChange={(e) => setNewInternship(prev => ({ ...prev, title: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="duration">Duration</Label>
                      <Select onValueChange={(value) => setNewInternship(prev => ({ ...prev, duration: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="3">3 months</SelectItem>
                          <SelectItem value="4">4 months</SelectItem>
                          <SelectItem value="6">6 months</SelectItem>
                          <SelectItem value="12">12 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="stipend">Stipend (Optional)</Label>
                      <Input
                        id="stipend"
                        placeholder="e.g., ₹25,000/month"
                        value={newInternship.stipend}
                        onChange={(e) => setNewInternship(prev => ({ ...prev, stipend: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="mode">Work Mode</Label>
                      <Select onValueChange={(value) => setNewInternship(prev => ({ ...prev, mode: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select work mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="remote">Remote</SelectItem>
                          <SelectItem value="on-site">On-site</SelectItem>
                          <SelectItem value="hybrid">Hybrid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Job Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe the internship role, responsibilities, and what the intern will learn..."
                      value={newInternship.description}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, description: e.target.value }))}
                      rows={4}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="skills">Required Skills</Label>
                    <Input
                      id="skills"
                      placeholder="e.g., React, JavaScript, CSS (comma separated)"
                      value={newInternship.skills}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, skills: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="requirements">Requirements & Qualifications</Label>
                    <Textarea
                      id="requirements"
                      placeholder="List the requirements, qualifications, and any other important details..."
                      value={newInternship.requirements}
                      onChange={(e) => setNewInternship(prev => ({ ...prev, requirements: e.target.value }))}
                      rows={3}
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="immediate" />
                    <Label htmlFor="immediate">Post immediately</Label>
                  </div>

                  <Button type="submit" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Post Internship
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="applicants" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardHeader>
                <CardTitle>Manage Applicants</CardTitle>
                <CardDescription>
                  Review and manage internship applications
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search applicants..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="applied">Applied</SelectItem>
                      <SelectItem value="shortlisted">Shortlisted</SelectItem>
                      <SelectItem value="hired">Hired</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Applicants List */}
            <div className="space-y-4">
              {mockApplicants.map((applicant) => (
                <Card key={applicant.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex space-x-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={`https://api.dicebear.com/6.x/initials/svg?seed=${applicant.name}`} />
                          <AvatarFallback>
                            {applicant.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg">{applicant.name}</h3>
                            <Badge className={getStatusColor(applicant.status)}>
                              {applicant.status}
                            </Badge>
                          </div>
                          
                          <div className="space-y-2 text-sm text-muted-foreground">
                            <p>{applicant.email}</p>
                            <p>{applicant.institution}</p>
                            <p>Applied for: <span className="text-primary">{applicant.appliedFor}</span></p>
                            <p>Applied on: {applicant.appliedDate}</p>
                            <p>Experience: {applicant.experience}</p>
                            
                            <div className="flex flex-wrap gap-2 mt-2">
                              {applicant.skills.map((skill) => (
                                <Badge key={skill} variant="secondary" className="text-xs">
                                  {skill}
                                </Badge>
                              ))}
                            </div>
                            
                            <div className="flex items-center space-x-1 mt-2">
                              <Star className="h-4 w-4 text-yellow-500 fill-current" />
                              <span>{applicant.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          View Profile
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4 mr-2" />
                          Resume
                        </Button>
                        
                        {applicant.status === 'applied' && (
                          <div className="flex space-x-2">
                            <Button 
                              size="sm" 
                              onClick={() => handleStatusChange(applicant.id, 'shortlisted')}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="destructive"
                              onClick={() => handleStatusChange(applicant.id, 'rejected')}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        )}
                        
                        {applicant.status === 'shortlisted' && (
                          <Button 
                            size="sm"
                            onClick={() => handleStatusChange(applicant.id, 'hired')}
                          >
                            Hire
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Interns Management</CardTitle>
                <CardDescription>
                  Monitor and manage your current interns' progress
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {mockCurrentInterns.map((intern) => (
                    <div key={intern.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg mb-1">{intern.name}</h3>
                          <p className="text-muted-foreground mb-2">{intern.position}</p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>Started: {intern.startDate}</span>
                            <span>Mentor: {intern.mentor}</span>
                            <span>Last submission: {intern.lastSubmission}</span>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <FileText className="h-4 w-4 mr-2" />
                            View Tasks
                          </Button>
                          <Button size="sm" variant="outline">
                            <Upload className="h-4 w-4 mr-2" />
                            Assign Task
                          </Button>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-center justify-between text-sm">
                          <span>Progress</span>
                          <span>{intern.tasksCompleted}/{intern.totalTasks} tasks completed</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${intern.progress}%` }}
                          />
                        </div>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Provide Feedback
                        </Button>
                        <Button size="sm" variant="outline">
                          Generate Certificate
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Application Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Applications</span>
                      <span className="text-2xl">155</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Shortlisted</span>
                      <span className="text-2xl">25</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Hired</span>
                      <span className="text-2xl">6</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Conversion Rate</span>
                      <span className="text-2xl">16%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Performance Stats</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Avg. Completion Rate</span>
                      <span className="text-2xl">87%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Avg. Intern Rating</span>
                      <span className="text-2xl">4.6/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Time to Hire</span>
                      <span className="text-2xl">8 days</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Active Internships</span>
                      <span className="text-2xl">
                        {mockInternships.filter(i => i.status === 'active').length}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>Company Settings</span>
                </CardTitle>
                <CardDescription>
                  Manage your company profile and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="company-name">Company Name</Label>
                      <Input id="company-name" defaultValue="TechCorp Solutions" />
                    </div>
                    <div>
                      <Label htmlFor="company-email">Contact Email</Label>
                      <Input id="company-email" defaultValue={user.email} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="company-description">Company Description</Label>
                    <Textarea 
                      id="company-description"
                      placeholder="Describe your company and what you do..."
                      rows={4}
                    />
                  </div>
                  <div>
                    <Label htmlFor="company-website">Website</Label>
                    <Input id="company-website" placeholder="https://yourcompany.com" />
                  </div>
                  <div className="space-y-2">
                    <Label>Notification Preferences</Label>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Switch id="email-notifications" defaultChecked />
                        <Label htmlFor="email-notifications">Email notifications for new applications</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Switch id="weekly-reports" defaultChecked />
                        <Label htmlFor="weekly-reports">Weekly performance reports</Label>
                      </div>
                    </div>
                  </div>
                  <Button>Save Settings</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}