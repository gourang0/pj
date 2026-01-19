import { useState } from 'react';
import { Save, Bell, Shield, Database, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import AdminLayout from '@/components/admin/AdminLayout';
import { useToast } from '@/hooks/use-toast';

const AdminSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    siteName: 'Projection Education Network',
    siteEmail: 'hr@projectiononline.com',
    sitePhone: '+91 8878608090',
    enableNotifications: true,
    enableRegistrations: true,
    maintenanceMode: false,
    apiEndpoint: '',
  });

  const handleSave = () => {
    // TODO: Save to your backend
    toast({ title: 'Settings saved successfully' });
  };

  return (
    <AdminLayout>
      <div className="max-w-3xl space-y-6">
        <div>
          <h2 className="font-heading text-2xl font-bold text-foreground">Settings</h2>
          <p className="text-muted-foreground">Manage your website configuration and preferences.</p>
        </div>

        {/* General Settings */}
        <Card className="animate-fade-in-up">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5 text-primary" />
              General Settings
            </CardTitle>
            <CardDescription>Basic website information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="siteName">Site Name</Label>
              <Input
                id="siteName"
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="siteEmail">Contact Email</Label>
                <Input
                  id="siteEmail"
                  type="email"
                  value={settings.siteEmail}
                  onChange={(e) => setSettings({ ...settings, siteEmail: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sitePhone">Contact Phone</Label>
                <Input
                  id="sitePhone"
                  value={settings.sitePhone}
                  onChange={(e) => setSettings({ ...settings, sitePhone: e.target.value })}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Backend Configuration */}
        <Card className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ExternalLink className="h-5 w-5 text-secondary" />
              Backend Configuration
            </CardTitle>
            <CardDescription>Connect to your external backend API</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-muted/50 border border-border">
              <p className="text-sm text-muted-foreground mb-2">
                This admin panel is designed to work with any REST API backend. Configure your API endpoint below:
              </p>
              <div className="space-y-2">
                <Label htmlFor="apiEndpoint">API Base URL</Label>
                <Input
                  id="apiEndpoint"
                  placeholder="https://your-api.com/api"
                  value={settings.apiEndpoint}
                  onChange={(e) => setSettings({ ...settings, apiEndpoint: e.target.value })}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                Leave empty to use mock data for demonstration.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Feature Toggles */}
        <Card className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-accent" />
              Feature Toggles
            </CardTitle>
            <CardDescription>Enable or disable website features</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Send email alerts for new registrations</p>
              </div>
              <Switch
                checked={settings.enableNotifications}
                onCheckedChange={(checked) => setSettings({ ...settings, enableNotifications: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Course Registrations</p>
                <p className="text-sm text-muted-foreground">Allow new students to register for courses</p>
              </div>
              <Switch
                checked={settings.enableRegistrations}
                onCheckedChange={(checked) => setSettings({ ...settings, enableRegistrations: checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Maintenance Mode</p>
                <p className="text-sm text-muted-foreground">Show maintenance page to visitors</p>
              </div>
              <Switch
                checked={settings.maintenanceMode}
                onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        <Card className="animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-500" />
              Security
            </CardTitle>
            <CardDescription>Account security settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20">
              <p className="text-sm text-green-700 dark:text-green-400">
                <strong>Note:</strong> For production use, connect this admin panel to your own secure authentication backend with proper password hashing and session management.
              </p>
            </div>
            <Button variant="outline">Change Password</Button>
          </CardContent>
        </Card>

        {/* Save button */}
        <div className="flex justify-end">
          <Button onClick={handleSave} size="lg">
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;