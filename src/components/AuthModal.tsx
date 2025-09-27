import React, { useState } from 'react';
import { X, Users, Building2, GraduationCap, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import type { User, UserRole } from '../App';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

export default function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '' as UserRole,
    institution: '',
    company: ''
  });

  const handleSubmit = (e: React.FormEvent, isLogin: boolean) => {
    e.preventDefault();
    
    // Mock authentication - in real app, this would validate with backend
    if (formData.email && formData.password && formData.role) {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name || formData.email.split('@')[0],
        email: formData.email,
        role: formData.role
      };
      onLogin(user);
    }
  };

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const roleOptions = [
    { value: 'student', label: 'Student', icon: Users, description: 'Find and apply for internships' },
    { value: 'industry', label: 'Industry Partner', icon: Building2, description: 'Post internships and hire talent' },
    { value: 'faculty', label: 'Faculty Member', icon: GraduationCap, description: 'Mentor and evaluate students' },
    { value: 'admin', label: 'Administrator', icon: Settings, description: 'Manage platform and compliance' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <CardHeader className="relative">
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-1 hover:bg-muted rounded-full"
          >
            <X className="h-5 w-5" />
          </button>
          <CardTitle>Welcome to NEP Internship Portal</CardTitle>
          <CardDescription>
            Choose your account type and get started
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Tabs defaultValue="login" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={(e) => updateFormData('email', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={(e) => updateFormData('password', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Account Type</Label>
                  <Select onValueChange={(value) => updateFormData('role', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      {roleOptions.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          <div className="flex items-center space-x-2">
                            <role.icon className="h-4 w-4" />
                            <span>{role.label}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <Button type="submit" className="w-full">
                  Login
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="register" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-3">
                  <Label>Select Your Role</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {roleOptions.map((role) => (
                      <button
                        key={role.value}
                        type="button"
                        onClick={() => updateFormData('role', role.value)}
                        className={`p-3 border rounded-lg text-left transition-colors ${
                          formData.role === role.value
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-border hover:border-muted-foreground'
                        }`}
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <role.icon className="h-4 w-4" />
                          <span className="text-sm">{role.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{role.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="register-name">Full Name</Label>
                    <Input
                      id="register-name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => updateFormData('name', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-email">Email</Label>
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => updateFormData('email', e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="register-password">Password</Label>
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => updateFormData('password', e.target.value)}
                      required
                    />
                  </div>

                  {formData.role === 'student' && (
                    <div className="space-y-2">
                      <Label htmlFor="institution">Educational Institution</Label>
                      <Input
                        id="institution"
                        placeholder="Enter your college/university name"
                        value={formData.institution}
                        onChange={(e) => updateFormData('institution', e.target.value)}
                      />
                    </div>
                  )}

                  {formData.role === 'industry' && (
                    <div className="space-y-2">
                      <Label htmlFor="company">Company Name</Label>
                      <Input
                        id="company"
                        placeholder="Enter your company name"
                        value={formData.company}
                        onChange={(e) => updateFormData('company', e.target.value)}
                      />
                    </div>
                  )}

                  {(formData.role === 'faculty' || formData.role === 'admin') && (
                    <div className="space-y-2">
                      <Label htmlFor="institution">Institution</Label>
                      <Input
                        id="institution"
                        placeholder="Enter your institution name"
                        value={formData.institution}
                        onChange={(e) => updateFormData('institution', e.target.value)}
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full" disabled={!formData.role}>
                    Create Account
                  </Button>
                </form>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            <p>Demo Mode: Use any email/password combination</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}