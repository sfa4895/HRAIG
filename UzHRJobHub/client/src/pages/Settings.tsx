import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Shield,
  Globe,
  Trash2,
  Download,
  Upload,
  Eye,
  EyeOff
} from 'lucide-react';
import { useToast } from '@/hooks/useToast';

export function Settings() {
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
    jobRecommendations: true,
    applicationUpdates: true,
    weeklyDigest: true,
    marketingEmails: false
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showEmail: false,
    showPhone: false,
    allowMessages: true,
    showOnlineStatus: true
  });

  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();

  const handleSave = () => {
    toast({
      title: "Muvaffaqiyat",
      description: "Sozlamalar saqlandi!",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-600 to-slate-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Sozlamalar</h1>
        <p className="text-gray-100">
          Hisobingiz va ilovangiz sozlamalarini boshqaring
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="profile">Profil</TabsTrigger>
          <TabsTrigger value="notifications">Bildirishnomalar</TabsTrigger>
          <TabsTrigger value="privacy">Maxfiylik</TabsTrigger>
          <TabsTrigger value="language">Til</TabsTrigger>
          <TabsTrigger value="account">Hisob</TabsTrigger>
        </TabsList>

        {/* Profile Settings */}
        <TabsContent value="profile">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Profil ma'lumotlari
              </CardTitle>
              <CardDescription>
                Shaxsiy ma'lumotlaringizni yangilang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Ism</Label>
                  <Input id="firstName" defaultValue="Akmal" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Familiya</Label>
                  <Input id="lastName" defaultValue="Karimov" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" defaultValue="akmal@example.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Telefon</Label>
                  <Input id="phone" defaultValue="+998901234567" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Joylashuv</Label>
                  <Select defaultValue="toshkent">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toshkent">Toshkent</SelectItem>
                      <SelectItem value="samarqand">Samarqand</SelectItem>
                      <SelectItem value="buxoro">Buxoro</SelectItem>
                      <SelectItem value="andijon">Andijon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title">Lavozim</Label>
                  <Input id="title" defaultValue="Frontend Developer" />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Parolni o'zgartirish</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Joriy parol</Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        placeholder="Joriy parolingiz"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">Yangi parol</Label>
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Yangi parolingiz"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Parolni tasdiqlang</Label>
                    <Input
                      id="confirmPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Parolni takrorlang"
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                O'zgarishlarni saqlash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Settings */}
        <TabsContent value="notifications">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-yellow-600" />
                Bildirishnoma sozlamalari
              </CardTitle>
              <CardDescription>
                Qanday bildirishnomalar olishni tanlang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Bildirishnoma kanallari</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="email-notifications">Email bildirishnomalar</Label>
                      <p className="text-sm text-muted-foreground">Email orqali bildirishnomalar olish</p>
                    </div>
                    <Switch
                      id="email-notifications"
                      checked={notifications.email}
                      onCheckedChange={(checked) => setNotifications({...notifications, email: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="push-notifications">Push bildirishnomalar</Label>
                      <p className="text-sm text-muted-foreground">Brauzer orqali bildirishnomalar</p>
                    </div>
                    <Switch
                      id="push-notifications"
                      checked={notifications.push}
                      onCheckedChange={(checked) => setNotifications({...notifications, push: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sms-notifications">SMS bildirishnomalar</Label>
                      <p className="text-sm text-muted-foreground">Telefon orqali SMS xabarlar</p>
                    </div>
                    <Switch
                      id="sms-notifications"
                      checked={notifications.sms}
                      onCheckedChange={(checked) => setNotifications({...notifications, sms: checked})}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Bildirishnoma turlari</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="job-recommendations">Ish tavsiyalari</Label>
                      <p className="text-sm text-muted-foreground">Yangi ish tavsiyalari haqida xabar</p>
                    </div>
                    <Switch
                      id="job-recommendations"
                      checked={notifications.jobRecommendations}
                      onCheckedChange={(checked) => setNotifications({...notifications, jobRecommendations: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="application-updates">Ariza yangilanishlari</Label>
                      <p className="text-sm text-muted-foreground">Arizalaringiz holati o'zgarganda</p>
                    </div>
                    <Switch
                      id="application-updates"
                      checked={notifications.applicationUpdates}
                      onCheckedChange={(checked) => setNotifications({...notifications, applicationUpdates: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="weekly-digest">Haftalik xulosa</Label>
                      <p className="text-sm text-muted-foreground">Haftalik faoliyat hisoboti</p>
                    </div>
                    <Switch
                      id="weekly-digest"
                      checked={notifications.weeklyDigest}
                      onCheckedChange={(checked) => setNotifications({...notifications, weeklyDigest: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="marketing-emails">Marketing xabarlari</Label>
                      <p className="text-sm text-muted-foreground">Yangi xususiyatlar va takliflar</p>
                    </div>
                    <Switch
                      id="marketing-emails"
                      checked={notifications.marketingEmails}
                      onCheckedChange={(checked) => setNotifications({...notifications, marketingEmails: checked})}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                Sozlamalarni saqlash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Settings */}
        <TabsContent value="privacy">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-green-600" />
                Maxfiylik sozlamalari
              </CardTitle>
              <CardDescription>
                Profilingiz va ma'lumotlaringizning ko'rinishini boshqaring
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Profil ko'rinishi</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="profile-visible">Profil ko'rinishi</Label>
                      <p className="text-sm text-muted-foreground">Ish beruvchilar profilingizni ko'ra olsinmi</p>
                    </div>
                    <Switch
                      id="profile-visible"
                      checked={privacy.profileVisible}
                      onCheckedChange={(checked) => setPrivacy({...privacy, profileVisible: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="show-email">Email ko'rsatish</Label>
                      <p className="text-sm text-muted-foreground">Email manzilingizni ko'rsatish</p>
                    </div>
                    <Switch
                      id="show-email"
                      checked={privacy.showEmail}
                      onCheckedChange={(checked) => setPrivacy({...privacy, showEmail: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="show-phone">Telefon ko'rsatish</Label>
                      <p className="text-sm text-muted-foreground">Telefon raqamingizni ko'rsatish</p>
                    </div>
                    <Switch
                      id="show-phone"
                      checked={privacy.showPhone}
                      onCheckedChange={(checked) => setPrivacy({...privacy, showPhone: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="allow-messages">Xabar yuborishga ruxsat</Label>
                      <p className="text-sm text-muted-foreground">Ish beruvchilar sizga xabar yubora olsinmi</p>
                    </div>
                    <Switch
                      id="allow-messages"
                      checked={privacy.allowMessages}
                      onCheckedChange={(checked) => setPrivacy({...privacy, allowMessages: checked})}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="show-online-status">Onlayn holatni ko'rsatish</Label>
                      <p className="text-sm text-muted-foreground">Onlayn ekanligingizni ko'rsatish</p>
                    </div>
                    <Switch
                      id="show-online-status"
                      checked={privacy.showOnlineStatus}
                      onCheckedChange={(checked) => setPrivacy({...privacy, showOnlineStatus: checked})}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                Sozlamalarni saqlash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Language Settings */}
        <TabsContent value="language">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-blue-600" />
                Til sozlamalari
              </CardTitle>
              <CardDescription>
                Interfeys tili va mintaqa sozlamalarini o'zgartiring
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="interface-language">Interfeys tili</Label>
                  <Select defaultValue="uz">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="uz">O'zbek (Lotin)</SelectItem>
                      <SelectItem value="ru">Русский</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date-format">Sana formati</Label>
                  <Select defaultValue="dd.mm.yyyy">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dd.mm.yyyy">DD.MM.YYYY</SelectItem>
                      <SelectItem value="mm/dd/yyyy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="yyyy-mm-dd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Vaqt mintaqasi</Label>
                  <Select defaultValue="asia/tashkent">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asia/tashkent">Toshkent (UTC+5)</SelectItem>
                      <SelectItem value="europe/moscow">Moskva (UTC+3)</SelectItem>
                      <SelectItem value="europe/london">London (UTC+0)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                Sozlamalarni saqlash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Account Settings */}
        <TabsContent value="account">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Download className="h-5 w-5 text-blue-600" />
                  Ma'lumotlarni eksport qilish
                </CardTitle>
                <CardDescription>
                  Barcha ma'lumotlaringizni yuklab oling
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Profilingiz, arizalaringiz va boshqa ma'lumotlaringizni JSON formatida yuklab olishingiz mumkin.
                </p>
                <Button variant="outline" className="w-full">
                  <Download className="h-4 w-4 mr-2" />
                  Ma'lumotlarni yuklab olish
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-green-600" />
                  Ma'lumotlarni import qilish
                </CardTitle>
                <CardDescription>
                  Boshqa platformadan ma'lumotlaringizni import qiling
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  LinkedIn, Indeed yoki boshqa platformalardan CV va ma'lumotlaringizni import qilishingiz mumkin.
                </p>
                <Button variant="outline" className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Fayl tanlash
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-red-600">
                  <Trash2 className="h-5 w-5" />
                  Hisobni o'chirish
                </CardTitle>
                <CardDescription className="text-red-600">
                  Bu amalni bekor qilib bo'lmaydi
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-red-600">
                  Hisobingizni o'chirsangiz, barcha ma'lumotlaringiz doimiy ravishda o'chiriladi. 
                  Bu amalni bekor qilib bo'lmaydi.
                </p>
                <Button variant="destructive" className="w-full">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Hisobni o'chirish
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}