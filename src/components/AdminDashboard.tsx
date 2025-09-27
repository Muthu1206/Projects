import React, { useState } from 'react';
import { 
  Users, Building2, GraduationCap, Shield, BarChart3, FileText,
  Settings, Download, Upload, CheckCircle, XCircle, AlertCircle,
  Search, Filter, Plus, Eye, Edit, Trash2, Calendar, TrendingUp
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
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import type { User } from '../App';

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

// Mock data
const mockUsers = [
  {
    id: '1',
    name: 'Priya Sharma',
    email: 'priya.sharma@student.edu',
    role: 'student',
    institution: 'IIT Delhi',
    status: 'active',
    lastLogin: '2024-09-25',
    joinedDate: '2024-08-01'
  },
  {
    id: '2',
    name: 'TechCorp Solutions',
    email: 'hr@techcorp.com',
    role: 'industry',
    institution: 'Technology Company',
    status: 'active',
    lastLogin: '2024-09-24',
    joinedDate: '2024-07-15'
  },
  {
    id: '3',
    name: 'Prof. John Doe',
    email: 'john.doe@university.edu',
    role: 'faculty',
    institution: 'IIT Delhi',
    status: 'active',
    lastLogin: '2024-09-23',
    joinedDate: '2024-06-01'
  }
];

const mockInternshipPosts = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechCorp Solutions',
    posted: '2024-09-20',
    status: 'pending',
    applications: 0,
    duration: '6 months',
    stipend: '₹25,000/month',
    verificationNotes: ''
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'Analytics Hub',
    posted: '2024-09-15',
    status: 'approved',
    applications: 78,
    duration: '4 months',
    stipend: '₹30,000/month',
    verificationNotes: 'Verified company credentials and internship details'
  },
  {
    id: '3',
    title: 'Marketing Intern',
    company: 'Suspicious Corp',
    posted: '2024-09-10',
    status: 'rejected',
    applications: 0,
    duration: '3 months',
    stipend: '₹50,000/month',
    verificationNotes: 'Company details could not be verified. Unrealistic stipend amount.'
  }
];

const mockAnalytics = {
  totalUsers: 1247,
  totalStudents: 856,
  totalCompanies: 234,
  totalFaculty: 157,
  activeInternships: 45,
  completedInternships: 123,
  totalApplications: 2341,
  successfulPlacements: 89,
  complianceScore: 94
};

const mockSystemLogs = [
  {
    id: '1',
    timestamp: '2024-09-25 14:30:22',
    type: 'user_registration',
    details: 'New student registered: priya.sharma@student.edu',
    severity: 'info'
  },
  {
    id: '2',
    timestamp: '2024-09-25 12:15:45',
    type: 'internship_verification',
    details: 'Internship post approved: Frontend Developer at TechCorp',
    severity: 'info'
  },
  {
    id: '3',
    timestamp: '2024-09-24 18:45:12',
    type: 'security_alert',
    details: 'Multiple failed login attempts detected for admin@system.com',
    severity: 'warning'
  }
];

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [verificationNotes, setVerificationNotes] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'inactive':
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'suspended':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'student':
        return <Users className="h-4 w-4" />;
      case 'industry':
        return <Building2 className="h-4 w-4" />;
      case 'faculty':
        return <GraduationCap className="h-4 w-4" />;
      case 'admin':
        return <Shield className="h-4 w-4" />;
      default:
        return <Users className="h-4 w-4" />;
    }
  };

  const handleApprovePost = (postId: string) => {
    console.log(`Approving post ${postId} with notes: ${verificationNotes}`);
    setSelectedPost(null);
    setVerificationNotes('');
  };

  const handleRejectPost = (postId: string) => {
    console.log(`Rejecting post ${postId} with notes: ${verificationNotes}`);
    setSelectedPost(null);
    setVerificationNotes('');
  };

  const pendingPosts = mockInternshipPosts.filter(post => post.status === 'pending');

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start">
            <div>
              <h1>Admin Dashboard</h1>
              <p className="text-muted-foreground mt-2">System Administration & Management</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="text-red-600 border-red-600">
                <Shield className="h-3 w-3 mr-1" />
                Administrator
              </Badge>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Users</p>
                  <p className="text-2xl">{mockAnalytics.totalUsers}</p>
                </div>
                <Users className="h-8 w-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Students</p>
                  <p className="text-2xl">{mockAnalytics.totalStudents}</p>
                </div>
                <GraduationCap className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Companies</p>
                  <p className="text-2xl">{mockAnalytics.totalCompanies}</p>
                </div>
                <Building2 className="h-8 w-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Internships</p>
                  <p className="text-2xl">{mockAnalytics.activeInternships}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">NEP Compliance</p>
                  <p className="text-2xl">{mockAnalytics.complianceScore}%</p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="verification">Verification</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
            <TabsTrigger value="reports">Reports</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* System Health */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>System Health</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span>System Status</span>
                      <Badge className="bg-green-100 text-green-800">Online</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Database Status</span>
                      <Badge className="bg-green-100 text-green-800">Healthy</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>API Status</span>
                      <Badge className="bg-green-100 text-green-800">Operational</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Backup Status</span>
                      <Badge className="bg-green-100 text-green-800">Current</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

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
                        <p className="text-sm">Internship posts to verify</p>
                        <p className="text-xs text-muted-foreground">{pendingPosts.length} pending</p>
                      </div>
                      <Button size="sm" variant="outline">Review</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm">User registrations to approve</p>
                        <p className="text-xs text-muted-foreground">3 pending</p>
                      </div>
                      <Button size="sm" variant="outline">Review</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="text-sm">System alerts</p>
                        <p className="text-xs text-muted-foreground">2 warnings</p>
                      </div>
                      <Button size="sm" variant="outline">View</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5" />
                  <span>Recent System Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockSystemLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex items-center space-x-3">
                      <div className={`h-2 w-2 rounded-full ${
                        log.severity === 'warning' ? 'bg-yellow-500' : 
                        log.severity === 'error' ? 'bg-red-500' : 'bg-green-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm">{log.details}</p>
                        <p className="text-xs text-muted-foreground">{log.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="users" className="space-y-6">
            {/* Search and Filter */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>User Management</span>
                  <Button size="sm">
                    <Plus className="h-4 w-4 mr-2" />
                    Add User
                  </Button>
                </CardTitle>
                <CardDescription>
                  Manage all platform users and their access
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search users..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={filterRole} onValueChange={setFilterRole}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Roles</SelectItem>
                      <SelectItem value="student">Students</SelectItem>
                      <SelectItem value="industry">Industry</SelectItem>
                      <SelectItem value="faculty">Faculty</SelectItem>
                      <SelectItem value="admin">Admins</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full md:w-48">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Users Table */}
            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Institution</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Last Login</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div className="flex items-center space-x-3">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src={`https://api.dicebear.com/6.x/initials/svg?seed=${user.name}`} />
                              <AvatarFallback>
                                {user.name.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-sm">{user.name}</p>
                              <p className="text-xs text-muted-foreground">{user.email}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getRoleIcon(user.role)}
                            <span className="text-sm capitalize">{user.role}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{user.institution}</span>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(user.status)}>
                            {user.status}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <span className="text-sm">{user.lastLogin}</span>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="verification" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Internship Post Verification</CardTitle>
                <CardDescription>
                  Review and verify internship postings to prevent fraudulent listings
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockInternshipPosts.map((post) => (
                    <div key={post.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4>{post.title}</h4>
                            <Badge className={getStatusColor(post.status)}>
                              {post.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            Company: {post.company} | Posted: {post.posted}
                          </p>
                          <div className="text-sm text-muted-foreground">
                            <p>Duration: {post.duration} | Stipend: {post.stipend}</p>
                            <p>Applications: {post.applications}</p>
                          </div>
                          
                          {post.verificationNotes && (
                            <div className={`mt-3 p-3 rounded-md ${
                              post.status === 'approved' ? 'bg-green-50' : 'bg-red-50'
                            }`}>
                              <p className={`text-sm ${
                                post.status === 'approved' ? 'text-green-800' : 'text-red-800'
                              }`}>
                                <strong>Notes:</strong> {post.verificationNotes}
                              </p>
                            </div>
                          )}
                        </div>
                        
                        {post.status === 'pending' && (
                          <div className="flex space-x-2 ml-4">
                            <Button 
                              size="sm"
                              onClick={() => setSelectedPost(post)}
                            >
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

            {/* Verification Modal */}
            {selectedPost && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <CardHeader>
                    <CardTitle>Verify Internship Post</CardTitle>
                    <CardDescription>
                      Review the internship details and approve or reject the posting
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4 mb-6">
                      <div>
                        <p><strong>Title:</strong> {selectedPost.title}</p>
                        <p><strong>Company:</strong> {selectedPost.company}</p>
                        <p><strong>Duration:</strong> {selectedPost.duration}</p>
                        <p><strong>Stipend:</strong> {selectedPost.stipend}</p>
                        <p><strong>Posted:</strong> {selectedPost.posted}</p>
                      </div>
                      
                      <div>
                        <Label htmlFor="verification-notes">Verification Notes</Label>
                        <Textarea
                          id="verification-notes"
                          placeholder="Add notes about the verification process..."
                          value={verificationNotes}
                          onChange={(e) => setVerificationNotes(e.target.value)}
                          rows={4}
                        />
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <Button onClick={() => handleApprovePost(selectedPost.id)}>
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Approve
                      </Button>
                      <Button 
                        variant="destructive"
                        onClick={() => handleRejectPost(selectedPost.id)}
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        Reject
                      </Button>
                      <Button 
                        variant="outline"
                        onClick={() => setSelectedPost(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Platform Statistics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>Total Applications</span>
                      <span className="text-2xl">{mockAnalytics.totalApplications}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Successful Placements</span>
                      <span className="text-2xl">{mockAnalytics.successfulPlacements}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Completion Rate</span>
                      <span className="text-2xl">
                        {Math.round((mockAnalytics.successfulPlacements / mockAnalytics.totalApplications) * 100)}%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Active Users (30 days)</span>
                      <span className="text-2xl">892</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5" />
                    <span>Growth Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span>New Users (This Month)</span>
                      <span className="text-2xl">156</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>New Companies</span>
                      <span className="text-2xl">23</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>New Internships</span>
                      <span className="text-2xl">67</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Monthly Growth</span>
                      <span className="text-2xl">+12%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="compliance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5" />
                  <span>NEP 2020 Compliance</span>
                </CardTitle>
                <CardDescription>
                  Monitor platform compliance with NEP 2020 guidelines
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span>Overall Compliance Score</span>
                      <span className="text-2xl">{mockAnalytics.complianceScore}%</span>
                    </div>
                    <Progress value={mockAnalytics.complianceScore} className="h-2" />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Credit Hour Compliance</span>
                        <Badge className="bg-green-100 text-green-800">98%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Duration Guidelines</span>
                        <Badge className="bg-green-100 text-green-800">95%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Evaluation Standards</span>
                        <Badge className="bg-green-100 text-green-800">92%</Badge>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Documentation</span>
                        <Badge className="bg-yellow-100 text-yellow-800">87%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Industry Partnerships</span>
                        <Badge className="bg-green-100 text-green-800">96%</Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 border rounded-lg">
                        <span className="text-sm">Quality Assurance</span>
                        <Badge className="bg-green-100 text-green-800">94%</Badge>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Data Export & Reports</span>
                </CardTitle>
                <CardDescription>
                  Generate and export platform reports for compliance and analysis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4>Standard Reports</h4>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        User Activity Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Internship Performance Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        NEP Compliance Report
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Download className="h-4 w-4 mr-2" />
                        Financial Summary
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4>Custom Reports</h4>
                    <div className="space-y-3">
                      <div>
                        <Label>Report Type</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select report type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user-analytics">User Analytics</SelectItem>
                            <SelectItem value="internship-trends">Internship Trends</SelectItem>
                            <SelectItem value="compliance-audit">Compliance Audit</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label>Date Range</Label>
                        <Select>
                          <SelectTrigger>
                            <SelectValue placeholder="Select date range" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="last-30-days">Last 30 Days</SelectItem>
                            <SelectItem value="last-quarter">Last Quarter</SelectItem>
                            <SelectItem value="last-year">Last Year</SelectItem>
                            <SelectItem value="custom">Custom Range</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <Button className="w-full">
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5" />
                  <span>System Settings</span>
                </CardTitle>
                <CardDescription>
                  Configure platform settings and security options
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="mb-4">Security Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Two-Factor Authentication</Label>
                          <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Auto User Approval</Label>
                          <p className="text-sm text-muted-foreground">Automatically approve student registrations</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Login Monitoring</Label>
                          <p className="text-sm text-muted-foreground">Monitor and log all login attempts</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-4">Platform Settings</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Maintenance Mode</Label>
                          <p className="text-sm text-muted-foreground">Enable maintenance mode for system updates</p>
                        </div>
                        <Switch />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Email Notifications</Label>
                          <p className="text-sm text-muted-foreground">Send system notifications via email</p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label>Analytics Tracking</Label>
                          <p className="text-sm text-muted-foreground">Enable usage analytics and tracking</p>
                        </div>
                        <Switch defaultChecked />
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