'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Save, 
  MessageCircle, 
  Palette, 
  Globe, 
  Bell,
  Shield,
  Code,
  Eye
} from 'lucide-react';

export default function SettingsPage() {
  const router = useRouter();
  const [settings, setSettings] = useState({
    chatWidget: {
      enabled: true,
      title: 'Need Help?',
      subtitle: 'We\'re here to help you!',
      primaryColor: '#3B82F6',
      position: 'bottom-right',
      welcomeMessage: 'Hello! How can we help you today?',
      offlineMessage: 'We\'re currently offline. Please leave a message and we\'ll get back to you.',
      showAgentPhotos: true,
      collectUserInfo: true
    },
    notifications: {
      emailNotifications: true,
      soundNotifications: true,
      browserNotifications: true,
      newMessageSound: 'default'
    },
    appearance: {
      theme: 'light',
      compactMode: false,
      showTimestamps: true
    },
    security: {
      requireApproval: false,
      autoAssignment: true,
      sessionTimeout: 30
    }
  });

  const handleSave = () => {
    // In real app, save to backend
    console.log('Saving settings:', settings);
    // Show success message
    alert('Settings saved successfully!');
  };

  const updateSetting = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="w-8 h-8 p-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
              <p className="text-gray-600">Configure your live chat experience</p>
            </div>
          </div>
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
            <Save className="w-4 h-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">
        <Tabs defaultValue="widget" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 bg-white border border-gray-200 p-1">
            <TabsTrigger value="widget" className="flex items-center space-x-2">
              <MessageCircle className="w-4 h-4" />
              <span>Chat Widget</span>
            </TabsTrigger>
            <TabsTrigger value="appearance" className="flex items-center space-x-2">
              <Palette className="w-4 h-4" />
              <span>Appearance</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center space-x-2">
              <Bell className="w-4 h-4" />
              <span>Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center space-x-2">
              <Shield className="w-4 h-4" />
              <span>Security</span>
            </TabsTrigger>
            <TabsTrigger value="embed" className="flex items-center space-x-2">
              <Code className="w-4 h-4" />
              <span>Embed Code</span>
            </TabsTrigger>
          </TabsList>

          {/* Chat Widget Settings */}
          <TabsContent value="widget" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Widget Configuration</CardTitle>
                    <CardDescription>
                      Configure how your chat widget appears to visitors
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="enabled">Enable Chat Widget</Label>
                        <p className="text-sm text-gray-500">Show chat widget on your website</p>
                      </div>
                      <Switch
                        id="enabled"
                        checked={settings.chatWidget.enabled}
                        onCheckedChange={(value) => updateSetting('chatWidget', 'enabled', value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">Widget Title</Label>
                      <Input
                        id="title"
                        value={settings.chatWidget.title}
                        onChange={(e) => updateSetting('chatWidget', 'title', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subtitle">Widget Subtitle</Label>
                      <Input
                        id="subtitle"
                        value={settings.chatWidget.subtitle}
                        onChange={(e) => updateSetting('chatWidget', 'subtitle', e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="color">Primary Color</Label>
                      <div className="flex items-center space-x-3">
                        <Input
                          id="color"
                          type="color"
                          value={settings.chatWidget.primaryColor}
                          onChange={(e) => updateSetting('chatWidget', 'primaryColor', e.target.value)}
                          className="w-16 h-10 p-1"
                        />
                        <Input
                          value={settings.chatWidget.primaryColor}
                          onChange={(e) => updateSetting('chatWidget', 'primaryColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Messages</CardTitle>
                    <CardDescription>
                      Customize automated messages
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="welcome">Welcome Message</Label>
                      <Textarea
                        id="welcome"
                        value={settings.chatWidget.welcomeMessage}
                        onChange={(e) => updateSetting('chatWidget', 'welcomeMessage', e.target.value)}
                        rows={3}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="offline">Offline Message</Label>
                      <Textarea
                        id="offline"
                        value={settings.chatWidget.offlineMessage}
                        onChange={(e) => updateSetting('chatWidget', 'offlineMessage', e.target.value)}
                        rows={3}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Preview */}
              <div>
                <Card className="sticky top-6">
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Eye className="w-4 h-4" />
                      <span>Live Preview</span>
                    </CardTitle>
                    <CardDescription>
                      See how your chat widget will look
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-100 p-6 rounded-lg min-h-[400px] relative">
                      {/* Mock website background */}
                      <div className="space-y-4 opacity-50">
                        <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                        <div className="h-20 bg-gray-300 rounded"></div>
                        <div className="h-4 bg-gray-300 rounded w-2/3"></div>
                      </div>

                      {/* Chat Widget Preview */}
                      {settings.chatWidget.enabled && (
                        <div className="absolute bottom-4 right-4">
                          <div 
                            className="bg-white rounded-2xl shadow-2xl w-80 max-h-96 flex flex-col"
                            style={{ borderTopColor: settings.chatWidget.primaryColor, borderTopWidth: '3px' }}
                          >
                            <div 
                              className="p-4 text-white rounded-t-2xl"
                              style={{ backgroundColor: settings.chatWidget.primaryColor }}
                            >
                              <h3 className="font-semibold text-sm">{settings.chatWidget.title}</h3>
                              <p className="text-xs opacity-90">{settings.chatWidget.subtitle}</p>
                            </div>
                            <div className="p-4 flex-1">
                              <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-sm text-sm">
                                {settings.chatWidget.welcomeMessage}
                              </div>
                            </div>
                            <div className="p-4 border-t border-gray-100">
                              <div className="flex items-center space-x-2">
                                <Input placeholder="Type a message..." className="flex-1 h-8 text-sm" />
                                <Button size="sm" className="h-8 w-8 p-0" style={{ backgroundColor: settings.chatWidget.primaryColor }}>
                                  →
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Other tabs content */}
          <TabsContent value="appearance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Admin Panel Appearance</CardTitle>
                <CardDescription>
                  Customize how the admin panel looks and feels
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Dark Mode</Label>
                    <p className="text-sm text-gray-500">Toggle between light and dark themes</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Compact Mode</Label>
                    <p className="text-sm text-gray-500">Use more condensed spacing</p>
                  </div>
                  <Switch 
                    checked={settings.appearance.compactMode}
                    onCheckedChange={(value) => updateSetting('appearance', 'compactMode', value)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>
                  Choose how you want to be notified of new messages
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-gray-500">Receive email alerts for new messages</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.emailNotifications}
                    onCheckedChange={(value) => updateSetting('notifications', 'emailNotifications', value)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Browser Notifications</Label>
                    <p className="text-sm text-gray-500">Show browser notifications</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.browserNotifications}
                    onCheckedChange={(value) => updateSetting('notifications', 'browserNotifications', value)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Sound Notifications</Label>
                    <p className="text-sm text-gray-500">Play sound when new message arrives</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.soundNotifications}
                    onCheckedChange={(value) => updateSetting('notifications', 'soundNotifications', value)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Security Settings</CardTitle>
                <CardDescription>
                  Manage security and access controls
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Require Message Approval</Label>
                    <p className="text-sm text-gray-500">Review messages before they are sent</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="timeout">Session Timeout (minutes)</Label>
                  <Input
                    id="timeout"
                    type="number"
                    value={settings.security.sessionTimeout}
                    onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                    className="w-32"
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="embed" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Embed Code</CardTitle>
                <CardDescription>
                  Copy this code and paste it into your website
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
                  <pre>{`<script>
  (function() {
    var script = document.createElement('script');
    script.src = 'https://your-domain.com/chat-widget.js';
    script.setAttribute('data-chat-id', 'your-chat-id');
    document.head.appendChild(script);
  })();
</script>`}</pre>
                </div>
                <Button className="mt-4" onClick={() => navigator.clipboard.writeText('embed-code')}>
                  Copy Code
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}