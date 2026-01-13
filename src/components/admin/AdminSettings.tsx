import { useState } from 'react';
import { Save, Server, Palette, Shield, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { toast } from '@/hooks/use-toast';

const AdminSettings = () => {
  const [settings, setSettings] = useState({
    // General
    siteName: 'IPTV Player',
    siteUrl: '',
    maxConnections: 1,
    
    // Appearance
    darkMode: true,
    accentColor: 'blue',
    showLogos: true,
    
    // Player
    autoPlay: true,
    defaultQuality: 'auto',
    bufferSize: 30,
    
    // Notifications
    enableNotifications: false,
    emailAlerts: false,
    
    // Security
    enableAuth: false,
    allowRegistration: false,
  });

  const handleSave = () => {
    // Save settings logic here
    toast({
      title: "Cilësimet u ruajtën",
      description: "Të gjitha ndryshimet janë ruajtur me sukses",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Cilësimet</h2>
          <p className="text-slate-400">Menaxho cilësimet e sistemit</p>
        </div>
        <Button onClick={handleSave} className="bg-blue-500 hover:bg-blue-600 text-white">
          <Save className="h-4 w-4 mr-2" />
          Ruaj Cilësimet
        </Button>
      </div>

      {/* General Settings */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Server className="h-5 w-5 text-blue-400" />
            Cilësimet e Përgjithshme
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Emri i Site-it</Label>
              <Input
                value={settings.siteName}
                onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <Label>URL e Site-it</Label>
              <Input
                value={settings.siteUrl}
                onChange={(e) => setSettings({ ...settings, siteUrl: e.target.value })}
                placeholder="https://..."
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
            <div>
              <Label>Lidhjet Maksimale</Label>
              <Input
                type="number"
                value={settings.maxConnections}
                onChange={(e) => setSettings({ ...settings, maxConnections: parseInt(e.target.value) })}
                className="bg-slate-700 border-slate-600 text-white"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Palette className="h-5 w-5 text-purple-400" />
            Dukja
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Modaliteti i Errët</Label>
              <p className="text-sm text-slate-400">Përdor temën e errët</p>
            </div>
            <Switch
              checked={settings.darkMode}
              onCheckedChange={(checked) => setSettings({ ...settings, darkMode: checked })}
            />
          </div>
          <Separator className="bg-slate-700" />
          <div className="flex items-center justify-between">
            <div>
              <Label>Shfaq Logot</Label>
              <p className="text-sm text-slate-400">Shfaq logot e kanaleve në listë</p>
            </div>
            <Switch
              checked={settings.showLogos}
              onCheckedChange={(checked) => setSettings({ ...settings, showLogos: checked })}
            />
          </div>
          <Separator className="bg-slate-700" />
          <div>
            <Label>Ngjyra e Akcentit</Label>
            <div className="flex gap-2 mt-2">
              {['blue', 'green', 'purple', 'orange', 'pink'].map(color => (
                <button
                  key={color}
                  onClick={() => setSettings({ ...settings, accentColor: color })}
                  className={`w-8 h-8 rounded-full bg-${color}-500 transition-transform hover:scale-110 ${
                    settings.accentColor === color ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-800' : ''
                  }`}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Player Settings */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Server className="h-5 w-5 text-green-400" />
            Player-i Video
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Auto Play</Label>
              <p className="text-sm text-slate-400">Fillo luajtjen automatikisht</p>
            </div>
            <Switch
              checked={settings.autoPlay}
              onCheckedChange={(checked) => setSettings({ ...settings, autoPlay: checked })}
            />
          </div>
          <Separator className="bg-slate-700" />
          <div>
            <Label>Cilësia Parazgjedhje</Label>
            <select
              value={settings.defaultQuality}
              onChange={(e) => setSettings({ ...settings, defaultQuality: e.target.value })}
              className="w-full mt-2 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white"
            >
              <option value="auto">Auto</option>
              <option value="1080p">1080p</option>
              <option value="720p">720p</option>
              <option value="480p">480p</option>
            </select>
          </div>
          <Separator className="bg-slate-700" />
          <div>
            <Label>Buffer Size (sekonda)</Label>
            <Input
              type="number"
              value={settings.bufferSize}
              onChange={(e) => setSettings({ ...settings, bufferSize: parseInt(e.target.value) })}
              className="bg-slate-700 border-slate-600 text-white"
            />
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Bell className="h-5 w-5 text-orange-400" />
            Njoftimet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Aktivizo Njoftimet</Label>
              <p className="text-sm text-slate-400">Merr njoftime për ngjarje të rëndësishme</p>
            </div>
            <Switch
              checked={settings.enableNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, enableNotifications: checked })}
            />
          </div>
          <Separator className="bg-slate-700" />
          <div className="flex items-center justify-between">
            <div>
              <Label>Njoftime me Email</Label>
              <p className="text-sm text-slate-400">Dërgo njoftime në email</p>
            </div>
            <Switch
              checked={settings.emailAlerts}
              onCheckedChange={(checked) => setSettings({ ...settings, emailAlerts: checked })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Shield className="h-5 w-5 text-red-400" />
            Siguria
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>Aktivizo Authentikimin</Label>
              <p className="text-sm text-slate-400">Kërko login për akses</p>
            </div>
            <Switch
              checked={settings.enableAuth}
              onCheckedChange={(checked) => setSettings({ ...settings, enableAuth: checked })}
            />
          </div>
          <Separator className="bg-slate-700" />
          <div className="flex items-center justify-between">
            <div>
              <Label>Lejo Regjistrimin</Label>
              <p className="text-sm text-slate-400">Lejo përdoruesit e rinj të regjistrohen</p>
            </div>
            <Switch
              checked={settings.allowRegistration}
              onCheckedChange={(checked) => setSettings({ ...settings, allowRegistration: checked })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminSettings;
