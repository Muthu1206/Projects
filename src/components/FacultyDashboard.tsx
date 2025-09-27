import React, { useState } from 'react';
import { 
  Users, BookOpen, CheckCircle, Clock, MessageCircle, Video,
  Calendar, Star, FileText, Award, TrendingUp, AlertCircle,
  Eye, Check, X, Settings, Search, Filter
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Progress } from './ui/progress';
import type { User } from '../App';

interface FacultyDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockStudents = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@student.edu',
    rollNumber: 'CS21B001',
    internshipTitle: 'Frontend Developer Intern',
    company: 'TechCorp Solutions',
    startDate: '2024-08-15',
    endDate: '2024-12-15',
    progress: 75,
    status: 'active',
    lastSubmission: '2024-09-25',
    totalEntries: 45,
    pendingEntries: 3,
    creditsEarned: 12,
    totalCredits: 16,
    rating: 4.5
  },
  {
    id: '2',
    name: 'Rohit Kumar',
    email: 'rohit.kumar@student.edu',
    rollNumber: 'CS21B002',
    internshipTitle: 'Data Science Intern',
    company: 'Analytics Hub',
    startDate: '2024-09-01',
    endDate: '2024-12-31',
    progress: 40,
    status: 'active',
    lastSubmission: '2024-09-24',
    totalEntries: 18,
    pendingEntries: 2,
    creditsEarned: 6,
    totalCredits: 15,
    rating: 4.2
  },
  {
    id: '3',
    name: 'Anita Singh',
    email: 'anita.singh@student.edu',
    rollNumber: 'CS21B003',
    internshipTitle: 'Marketing Intern',
    company: 'GrowthMax',
    startDate: '2024-07-01',
    endDate: '2024-10-01',
    progress: 100,
    status: 'completed',
    lastSubmission: '2024-09-30',
    totalEntries: 60,
    pendingEntries: 0,
    creditsEarned: 12,
    totalCredits: 12,
    rating: 4.8
  }
];

const mockLogbookEntries = [
  {
    id: '1',
    studentName: 'Priya Sharma',
    studentId: '1',
    date: '2024-09-25',
    task: 'Developed user authentication component',
    hours: 8,
    description: 'Implemented login/signup functionality using React hooks and JWT tokens. Created reusable components for form validation.',
    status: 'pending',
    submittedAt: '2024-09-25 18:30'
  },
  {
    id: '2',
    studentName: 'Rohit Kumar',
    studentId: '2',
    date: '2024-09-24',
    task: 'Data analysis and visualization',
    hours: 7,
    description: 'Analyzed customer behavior data using Python pandas and created interactive dashboards with Plotly.',
    status: 'pending',
    submittedAt: '2024-09-24 19:15'
  },
  {
    id: '3',
    studentName: 'Priya Sharma',
    studentId: '1',
    date: '2024-09-23',
    task: 'Code review and bug fixes',
    hours: 6,
    description: 'Reviewed team code and fixed issues in the payment gateway integration.',
    status: 'approved',
    submittedAt: '2024-09-23 17:45',
    feedback: 'Excellent work on identifying and fixing the payment issues. Good attention to detail.',
    rating: 5
  }
];

const mockMeetings = [
  {
    id: '1',
    studentName: 'Priya Sharma',
    date: '2024-09-28',
    time: '10:00 AM',
    type: 'weekly-review',
    status: 'scheduled',
    agenda: 'Review authentication module progress'
  },
  {
    id: '2',
    studentName: 'Rohit Kumar',
    date: '2024-09-27',
    time: '2:00 PM',
    type: 'mentorship',
    status: 'completed',
    agenda: 'Discuss machine learning model optimization'
  }
];

export default function FacultyDashboard({ user, onLogout }: FacultyDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedEntry, setSelectedEntry] = useState<any>(null);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApproveEntry = (entryId: string) => {
    // Handle approval logic here
    console.log(`Approving entry ${entryId} with feedback: ${feedback}, rating: ${rating}`);
    setSelectedEntry(null);
    setFeedback('');
    setRating(0);
  };

  const handleRejectEntry = (entryId: string) => {
    // Handle rejection logic here
    console.log(`Rejecting entry ${entryId} with feedback: ${feedback}`);
    setSelectedEntry(null);
    setFeedback('');
  };

  const pendingEntries = mockLogbookEntries.filter(entry => entry.status === 'pending');
  const activeStudents = mockStudents.filter(student => student.status === 'active');

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1>Faculty Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back, Prof. {user.name}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-purple-600 border-purple-600">
                Faculty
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
                  <p className="text-sm text-muted-foreground">Assigned Students</p>
                  <p className="text-2xl">{mockStudents.length}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Reviews</p>
                  <p className="text-2xl">{pendingEntries.length}</p>
                </div>
                <Clock className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Internships</p>
                  <p className="text-2xl">{activeStudents.length}</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. Student Rating</p>
                  <p className="text-2xl">4.5</p>
                </div>
                <Star className="h-8 w-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="meetings">Meetings</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Pending Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertCircle className="h-5 w-5" />
                    <span>Pending Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm">Logbook entries to review</p>
                        <p className="text-xs text-muted-foreground">{pendingEntries.length} pending</p>
                      </div>
                      <Button size="sm" variant="outline">Review</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm">Credit approvals needed</p>
                        <p className="text-xs text-muted-foreground">2 students</p>
                      </div>
                      <Button size="sm" variant="outline">Approve</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm">Upcoming meetings</p>
                        <p className="text-xs text-muted-foreground">3 this week</p>
                      </div>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Student Progress Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Student Progress</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {activeStudents.slice(0, 3).map((student) => (
                      <div key={student.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm">{student.name}</p>
                            <p className="text-xs text-muted-foreground">{student.company}</p>
                          </div>
                          <span className="text-sm">{student.progress}%</span>
                        </div>
                        <Progress value={student.progress} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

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
                    <FileText className="h-4 w-4 text-blue-500" />
                    <div className="flex-1">
                      <p className="text-sm">Priya Sharma submitted logbook entry</p>
                      <p className="text-xs text-muted-foreground">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <div className="flex-1">
                      <p className="text-sm">Approved Rohit's weekly report</p>
                      <p className="text-xs text-muted-foreground">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Video className="h-4 w-4 text-purple-500" />
                    <div className="flex-1">
                      <p className="text-sm">Completed mentorship meeting with Anita</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>
                  Track and mentor your assigned students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search students..."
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
                      <SelectItem value="all">All Students</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Students List */}
            <div className="space-y-4">
              {mockStudents.map((student) => (
                <Card key={student.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex space-x-4 flex-1">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={`https://api.dicebear.com/6.x/initials/svg?seed=${student.name}`} />
                          <AvatarFallback>
                            {student.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg">{student.name}</h3>
                            <Badge className={getStatusColor(student.status)}>
                              {student.status}
                            </Badge>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                            <div className="space-y-1">
                              <p>Roll: {student.rollNumber}</p>
                              <p>Email: {student.email}</p>
                              <p>Company: {student.company}</p>
                              <p>Role: {student.internshipTitle}</p>
                            </div>
                            <div className="space-y-1">
                              <p>Duration: {student.startDate} to {student.endDate}</p>
                              <p>Last submission: {student.lastSubmission}</p>
                              <p>Logbook entries: {student.totalEntries}</p>
                              <p>Credits: {student.creditsEarned}/{student.totalCredits}</p>
                            </div>
                          </div>
                          
                          <div className="mt-3">
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span>Progress</span>
                              <span>{student.progress}%</span>
                            </div>
                            <Progress value={student.progress} className="h-2" />
                          </div>
                          
                          <div className="flex items-center space-x-1 mt-2">
                            <Star className="h-4 w-4 text-yellow-500 fill-current" />
                            <span className="text-sm">{student.rating}/5</span>
                            {student.pendingEntries > 0 && (
                              <Badge variant="secondary" className="ml-2">
                                {student.pendingEntries} pending
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Button>
                        <Button size="sm" variant="outline">
                          <Video className="h-4 w-4 mr-2" />
                          Schedule Meeting
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Logbook Entry Reviews</CardTitle>
                <CardDescription>
                  Review and approve student logbook submissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockLogbookEntries.map((entry) => (
                    <div key={entry.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4>{entry.studentName}</h4>
                            <Badge className={getStatusColor(entry.status)}>
                              {entry.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {entry.date} • {entry.hours} hours • Submitted {entry.submittedAt}
                          </p>
                          <h5 className="mb-2">{entry.task}</h5>
                          <p className="text-sm mb-3">{entry.description}</p>
                          
                          {entry.status === 'approved' && entry.feedback && (
                            <div className="bg-green-50 p-3 rounded-md mb-3">
                              <p className="text-sm text-green-800">
                                <strong>Your Feedback:</strong> {entry.feedback}
                              </p>
                              <div className="flex items-center space-x-1 mt-1">
                                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                                <span className="text-sm text-green-800">Rating: {entry.rating}/5</span>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        {entry.status === 'pending' && (
                          <div className="flex space-x-2 ml-4">
                            <Button 
                              size="sm"
                              onClick={() => setSelectedEntry(entry)}
                            >
                              <Check className="h-4 w-4 mr-2" />
                              Review
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Review Modal */}
            {selectedEntry && (
              <Card className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <div className="bg-background rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <h3 className="text-lg mb-4">Review Logbook Entry</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <p><strong>Student:</strong> {selectedEntry.studentName}</p>
                      <p><strong>Date:</strong> {selectedEntry.date}</p>
                      <p><strong>Hours:</strong> {selectedEntry.hours}</p>
                      <p><strong>Task:</strong> {selectedEntry.task}</p>
                    </div>
                    
                    <div>
                      <Label>Description</Label>
                      <div className="p-3 bg-muted rounded-md">
                        {selectedEntry.description}
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="feedback">Feedback</Label>
                      <Textarea
                        id="feedback"
                        placeholder="Provide feedback for the student..."
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        rows={4}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="rating">Rating (1-5)</Label>
                      <Select onValueChange={(value) => setRating(parseInt(value))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select rating" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 - Poor</SelectItem>
                          <SelectItem value="2">2 - Below Average</SelectItem>
                          <SelectItem value="3">3 - Average</SelectItem>
                          <SelectItem value="4">4 - Good</SelectItem>
                          <SelectItem value="5">5 - Excellent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex space-x-3">
                    <Button onClick={() => handleApproveEntry(selectedEntry.id)}>
                      Approve
                    </Button>
                    <Button 
                      variant="destructive"
                      onClick={() => handleRejectEntry(selectedEntry.id)}
                    >
                      Reject
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => setSelectedEntry(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="meetings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5" />
                    <span>Meetings & Communication</span>
                  </span>
                  <Button size="sm">
                    <Video className="h-4 w-4 mr-2" />
                    Schedule Meeting
                  </Button>
                </CardTitle>
                <CardDescription>
                  Manage meetings and communication with students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockMeetings.map((meeting) => (
                    <div key={meeting.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4>{meeting.studentName}</h4>
                          <Badge variant={meeting.status === 'scheduled' ? 'default' : 'secondary'}>
                            {meeting.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {meeting.date} at {meeting.time}
                        </p>
                        <p className="text-sm">{meeting.agenda}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        {meeting.status === 'scheduled' && (
                          <>
                            <Button size="sm" variant="outline">
                              <Video className="h-4 w-4 mr-2" />
                              Join
                            </Button>
                            <Button size="sm" variant="outline">
                              Reschedule
                            </Button>
                          </>
                        )}
                        {meeting.status === 'completed' && (
                          <Button size="sm" variant="outline">
                            View Notes
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <FileText className="h-5 w-5" />
                    <span>Performance Reports</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Students Mentored</span>
                      <span className="text-2xl">{mockStudents.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Successful Completions</span>
                      <span className="text-2xl">
                        {mockStudents.filter(s => s.status === 'completed').length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Average Student Rating</span>
                      <span className="text-2xl">4.5/5</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Total Credits Approved</span>
                      <span className="text-2xl">87</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Award className="h-5 w-5" />
                    <span>Credit Management</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm">Priya Sharma</span>
                        <Badge variant="secondary">Pending Approval</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Credits: 12/16</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm">Rohit Kumar</span>
                        <Badge variant="secondary">In Progress</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Credits: 6/15</p>
                    </div>
                    <div className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm">Anita Singh</span>
                        <Badge className="bg-green-100 text-green-800">Completed</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">Credits: 12/12</p>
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
                  <span>Faculty Settings</span>
                </CardTitle>
                <CardDescription>
                  Manage your profile and mentorship preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="faculty-name">Name</Label>
                      <Input id="faculty-name" defaultValue={user.name} />
                    </div>
                    <div>
                      <Label htmlFor="faculty-email">Email</Label>
                      <Input id="faculty-email" defaultValue={user.email} />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="department">Department</Label>
                    <Input id="department" placeholder="Computer Science" />
                  </div>
                  <div>
                    <Label htmlFor="expertise">Areas of Expertise</Label>
                    <Textarea 
                      id="expertise"
                      placeholder="List your areas of expertise and research interests..."
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="office-hours">Office Hours</Label>
                    <Input id="office-hours" placeholder="Mon-Fri 2:00 PM - 4:00 PM" />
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