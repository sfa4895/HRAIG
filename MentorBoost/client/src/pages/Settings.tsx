import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useTheme } from '@/components/ui/theme-provider';
import { getUserProfile, updateUserProfile } from '@/api/user';
import { User } from '@/types';
import {
  Settings as SettingsIcon,
  User as UserIcon,
  Bell,
  Shield,
  Globe,
  Palette,
  Upload,
  Trash2,
  Save,
  Download
} from 'lucide-react';
import { toast } from 'sonner';

export function Settings() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    bio: ''
  });
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    weeklyDigest: true,
    courseReminders: true
  });
  const [privacy, setPrivacy] = useState({
    publicProfile: true,
    showSkills: true,
    showProgress: false
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        console.log('Fetching user profile...');
        const response = await getUserProfile();
        setUser(response.user);
        setFormData({
          name: response.user.name || '',
          email: response.user.email || '',
          phone: '',
          bio: ''
        });
        console.log('User profile loaded successfully');
      } catch (error) {
        console.error('Error fetching user profile:', error);
        toast.error('Failed to load user profile');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      console.log('Saving profile...');
      await updateUserProfile(formData);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error('Failed to save profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language);
    localStorage.setItem('language', language);
    toast.success('Til muvaffaqiyatli o\'zgartirildi!');
  };

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme as 'light' | 'dark' | 'system');
    toast.success('Mavzu muvaffaqiyatli o\'zgartirildi!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500/10 to-purple-600/10 rounded-3xl p-6 border border-indigo-200/20">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <SettingsIcon className="h-8 w-8" />
          {t('settings')}
        </h1>
        <p className="text-muted-foreground">
          {t('manageAccount')}
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-muted/50">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <UserIcon className="h-4 w-4" />
            <span className="hidden md:inline">Profil</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            <span className="hidden md:inline">Bildirishlar</span>
          </TabsTrigger>
          <TabsTrigger value="privacy" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden md:inline">Maxfiylik</span>
          </TabsTrigger>
          <TabsTrigger value="language" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden md:inline">Til</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="flex items-center gap-2">
            <Palette className="h-4 w-4" />
            <span className="hidden md:inline">Ko'rinish</span>
          </TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('personalInformation')}</CardTitle>
              <CardDescription>
                Shaxsiy ma'lumotlaringizni yangilang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={user?.avatar} />
                  <AvatarFallback className="text-lg">
                    {user?.name?.charAt(0)?.toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="space-y-2">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Upload className="h-4 w-4" />
                    {t('uploadImage')}
                  </Button>
                  <Button variant="ghost" size="sm" className="flex items-center gap-2 text-destructive">
                    <Trash2 className="h-4 w-4" />
                    {t('removeImage')}
                  </Button>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">{t('fullName')}</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="rounded-2xl border-0 bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">{t('email')}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="rounded-2xl border-0 bg-muted/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">{t('phone')}</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="rounded-2xl border-0 bg-muted/50"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">{t('bio')}</Label>
                <Textarea
                  id="bio"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="rounded-2xl border-0 bg-muted/50"
                  rows={3}
                />
              </div>

              <Button
                onClick={handleSaveProfile}
                disabled={saving}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Save className="h-4 w-4 mr-2" />
                {saving ? 'Saqlanmoqda...' : t('saveChanges')}
              </Button>
            </CardContent>
          </Card>

          {/* Password Change */}
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('changePassword')}</CardTitle>
              <CardDescription>
                Hisobingiz xavfsizligi uchun parolni yangilang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">{t('currentPassword')}</Label>
                <Input
                  id="currentPassword"
                  type="password"
                  className="rounded-2xl border-0 bg-muted/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">{t('newPassword')}</Label>
                <Input
                  id="newPassword"
                  type="password"
                  className="rounded-2xl border-0 bg-muted/50"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">{t('confirmPassword')}</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  className="rounded-2xl border-0 bg-muted/50"
                />
              </div>
              <Button variant="outline">
                Parolni yangilash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notification Settings */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('notificationSettings')}</CardTitle>
              <CardDescription>
                Bildirishnoma sozlamalarini boshqaring
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('emailNotifications')}</Label>
                  <p className="text-sm text-muted-foreground">Email orqali bildirishnomalar olish</p>
                </div>
                <Switch
                  checked={notifications.email}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, email: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('pushNotifications')}</Label>
                  <p className="text-sm text-muted-foreground">Brauzer push bildirishnomalar</p>
                </div>
                <Switch
                  checked={notifications.push}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, push: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('weeklyDigest')}</Label>
                  <p className="text-sm text-muted-foreground">Haftalik jarayon xulasasi</p>
                </div>
                <Switch
                  checked={notifications.weeklyDigest}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyDigest: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('courseReminders')}</Label>
                  <p className="text-sm text-muted-foreground">Kurs eslatmalari va muddatlar</p>
                </div>
                <Switch
                  checked={notifications.courseReminders}
                  onCheckedChange={(checked) => setNotifications({ ...notifications, courseReminders: checked })}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Settings */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('privacySettings')}</CardTitle>
              <CardDescription>
                Maxfiylik va ma'lumotlar sozlamalari
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('publicProfile')}</Label>
                  <p className="text-sm text-muted-foreground">Profilingizni boshqalar ko'ra olsin</p>
                </div>
                <Switch
                  checked={privacy.publicProfile}
                  onCheckedChange={(checked) => setPrivacy({ ...privacy, publicProfile: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('showSkills')}</Label>
                  <p className="text-sm text-muted-foreground">Ko'nikmalaringizni ommaga ko'rsatish</p>
                </div>
                <Switch
                  checked={privacy.showSkills}
                  onCheckedChange={(checked) => setPrivacy({ ...privacy, showSkills: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base font-medium">{t('showProgress')}</Label>
                  <p className="text-sm text-muted-foreground">O'rganish jarayoningizni ko'rsatish</p>
                </div>
                <Switch
                  checked={privacy.showProgress}
                  onCheckedChange={(checked) => setPrivacy({ ...privacy, showProgress: checked })}
                />
              </div>

              <div className="pt-4 border-t">
                <div className="space-y-4">
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    {t('dataExport')}
                  </Button>
                  <Button variant="destructive" className="w-full justify-start">
                    <Trash2 className="h-4 w-4 mr-2" />
                    {t('deleteAccount')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Settings */}
        <TabsContent value="language" className="space-y-6">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('languageSettings')}</CardTitle>
              <CardDescription>
                Interfeys tilini tanlang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    i18n.language === 'uz' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleLanguageChange('uz')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">O'zbek tili</h3>
                      <p className="text-sm text-muted-foreground">Uzbek (Latin)</p>
                    </div>
                    {i18n.language === 'uz' && (
                      <Badge className="bg-primary text-primary-foreground">Faol</Badge>
                    )}
                  </div>
                </div>

                <div
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    i18n.language === 'ru' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleLanguageChange('ru')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">Русский язык</h3>
                      <p className="text-sm text-muted-foreground">Russian</p>
                    </div>
                    {i18n.language === 'ru' && (
                      <Badge className="bg-primary text-primary-foreground">Активный</Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance Settings */}
        <TabsContent value="appearance" className="space-y-6">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('themeSettings')}</CardTitle>
              <CardDescription>
                Interfeys ko'rinishini sozlang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    theme === 'light' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleThemeChange('light')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{t('lightMode')}</h3>
                      <p className="text-sm text-muted-foreground">Yorug' interfeys</p>
                    </div>
                    {theme === 'light' && (
                      <Badge className="bg-primary text-primary-foreground">Faol</Badge>
                    )}
                  </div>
                </div>

                <div
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    theme === 'dark' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleThemeChange('dark')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{t('darkMode')}</h3>
                      <p className="text-sm text-muted-foreground">Qorong'u interfeys</p>
                    </div>
                    {theme === 'dark' && (
                      <Badge className="bg-primary text-primary-foreground">Faol</Badge>
                    )}
                  </div>
                </div>

                <div
                  className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                    theme === 'system' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'
                  }`}
                  onClick={() => handleThemeChange('system')}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{t('systemMode')}</h3>
                      <p className="text-sm text-muted-foreground">Tizim sozlamalariga mos</p>
                    </div>
                    {theme === 'system' && (
                      <Badge className="bg-primary text-primary-foreground">Faol</Badge>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}