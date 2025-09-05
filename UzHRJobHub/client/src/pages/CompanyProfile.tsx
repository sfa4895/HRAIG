import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import {
  Building,
  MapPin,
  Mail,
  Phone,
  Globe,
  Users,
  Calendar,
  Star,
  Plus,
  Edit,
  Trash2,
  Upload,
  Camera,
  Award,
  Target,
  Eye,
  Heart,
  Linkedin,
  Facebook,
  Twitter,
  Instagram
} from 'lucide-react';
import { getCompanyProfile, updateCompanyProfile, addOffice, addEmployee } from '@/api/company';
import { useToast } from '@/hooks/useToast';

export function CompanyProfile() {
  const [company, setCompany] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const { toast } = useToast();

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const response = await getCompanyProfile();
        setCompany((response as any).company);
      } catch (error: any) {
        toast({
          title: "Xatolik",
          description: error.message,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchCompany();
  }, [toast]);

  const handleSave = async () => {
    try {
      await updateCompanyProfile(company);
      setEditing(false);
      toast({
        title: "Muvaffaqiyat",
        description: "Kompaniya profili muvaffaqiyatli yangilandi!",
      });
    } catch (error: any) {
      toast({
        title: "Xatolik",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Company Header */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg overflow-hidden">
        <div className="relative h-48 bg-gradient-to-r from-blue-600 to-indigo-600">
          {company?.coverImage && (
            <img 
              src={company.coverImage} 
              alt="Company cover" 
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-indigo-600/80"></div>
          <Button
            size="sm"
            variant="secondary"
            className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm border-white/30"
          >
            <Camera className="h-4 w-4 mr-2" />
            Rasm o'zgartirish
          </Button>
        </div>
        
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="relative -mt-16">
                <div className="w-24 h-24 rounded-xl bg-white p-2 shadow-lg">
                  {company?.logo ? (
                    <img 
                      src={company.logo} 
                      alt={company.name} 
                      className="w-full h-full object-contain rounded-lg"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white text-2xl font-bold">
                      {company?.name?.[0]}
                    </div>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="secondary"
                  className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0"
                >
                  <Camera className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-4">
                <CardTitle className="text-2xl">{company?.name}</CardTitle>
                <CardDescription className="text-lg">
                  {company?.industry}
                </CardDescription>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {company?.address?.city}, {company?.address?.country}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {company?.size} xodim
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {company?.founded} yildan beri
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <Button
                onClick={() => setEditing(!editing)}
                variant={editing ? "secondary" : "outline"}
              >
                <Edit className="h-4 w-4 mr-2" />
                {editing ? "Bekor qilish" : "Tahrirlash"}
              </Button>
              <Button variant="outline">
                <Eye className="h-4 w-4 mr-2" />
                Oldindan ko'rish
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Profil to'ldirilganligi:</span>
              <span className="text-sm text-blue-600 font-semibold">
                {company?.completionPercentage}%
              </span>
            </div>
            <Progress value={company?.completionPercentage} className="flex-1 max-w-xs" />
          </div>

          <p className="text-muted-foreground mb-4">
            {company?.description}
          </p>

          <div className="flex items-center gap-4">
            {company?.website && (
              <Button variant="outline" size="sm" asChild>
                <a href={company.website} target="_blank" rel="noopener noreferrer">
                  <Globe className="h-4 w-4 mr-2" />
                  Veb-sayt
                </a>
              </Button>
            )}
            {company?.socialMedia?.linkedin && (
              <Button variant="outline" size="sm" asChild>
                <a href={company.socialMedia.linkedin} target="_blank" rel="noopener noreferrer">
                  <Linkedin className="h-4 w-4 mr-2" />
                  LinkedIn
                </a>
              </Button>
            )}
            <Button variant="outline" size="sm">
              <Heart className="h-4 w-4 mr-2" />
              Kuzatish
            </Button>
          </div>

          {editing && (
            <div className="flex gap-2 pt-4 border-t mt-4">
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                Saqlash
              </Button>
              <Button variant="outline" onClick={() => setEditing(false)}>
                Bekor qilish
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Company Details Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-6 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="overview">Umumiy</TabsTrigger>
          <TabsTrigger value="about">Haqida</TabsTrigger>
          <TabsTrigger value="culture">Madaniyat</TabsTrigger>
          <TabsTrigger value="benefits">Imtiyozlar</TabsTrigger>
          <TabsTrigger value="offices">Ofislar</TabsTrigger>
          <TabsTrigger value="team">Jamoa</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-blue-600" />
                    Kompaniya haqida
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {editing ? (
                    <Textarea
                      value={company?.description || ''}
                      onChange={(e) => setCompany({...company, description: e.target.value})}
                      placeholder="Kompaniya haqida ma'lumot..."
                      className="min-h-32"
                    />
                  ) : (
                    <p className="text-muted-foreground leading-relaxed">
                      {company?.description}
                    </p>
                  )}
                </CardContent>
              </Card>

              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-600" />
                    Missiya va Vizyon
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Missiya</h4>
                    {editing ? (
                      <Textarea
                        value={company?.mission || ''}
                        onChange={(e) => setCompany({...company, mission: e.target.value})}
                        placeholder="Kompaniya missiyasi..."
                      />
                    ) : (
                      <p className="text-muted-foreground">
                        {company?.mission}
                      </p>
                    )}
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Vizyon</h4>
                    {editing ? (
                      <Textarea
                        value={company?.vision || ''}
                        onChange={(e) => setCompany({...company, vision: e.target.value})}
                        placeholder="Kompaniya vizyoni..."
                      />
                    ) : (
                      <p className="text-muted-foreground">
                        {company?.vision}
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5 text-purple-600" />
                    Aloqa ma'lumotlari
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Email</Label>
                    {editing ? (
                      <Input
                        value={company?.email || ''}
                        onChange={(e) => setCompany({...company, email: e.target.value})}
                        placeholder="info@company.com"
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">{company?.email}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Telefon</Label>
                    {editing ? (
                      <Input
                        value={company?.phone || ''}
                        onChange={(e) => setCompany({...company, phone: e.target.value})}
                        placeholder="+998 XX XXX XX XX"
                      />
                    ) : (
                      <p className="text-sm text-muted-foreground">{company?.phone}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label>Veb-sayt</Label>
                    {editing ? (
                      <Input
                        value={company?.website || ''}
                        onChange={(e) => setCompany({...company, website: e.target.value})}
                        placeholder="https://company.com"
                      />
                    ) : (
                      <a 
                        href={company?.website} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        {company?.website}
                      </a>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5 text-yellow-600" />
                    Kompaniya qiymatlari
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {company?.values?.map((value: string, index: number) => (
                      <Badge key={index} variant="secondary" className="bg-yellow-100 text-yellow-800">
                        {value}
                      </Badge>
                    ))}
                  </div>
                  {editing && (
                    <Button size="sm" variant="outline" className="mt-3 w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Qiymat qo'shish
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* About Tab */}
        <TabsContent value="about">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle>Kompaniya ma'lumotlari</CardTitle>
              <CardDescription>
                Asosiy ma'lumotlarni tahrirlang
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Kompaniya nomi</Label>
                  <Input
                    value={company?.name || ''}
                    onChange={(e) => setCompany({...company, name: e.target.value})}
                    placeholder="Kompaniya nomi"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Soha</Label>
                  <Select 
                    value={company?.industry || ''} 
                    onValueChange={(value) => setCompany({...company, industry: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Sohani tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="it">Axborot texnologiyalari</SelectItem>
                      <SelectItem value="finance">Moliya</SelectItem>
                      <SelectItem value="healthcare">Sog'liqni saqlash</SelectItem>
                      <SelectItem value="education">Ta'lim</SelectItem>
                      <SelectItem value="retail">Chakana savdo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Kompaniya hajmi</Label>
                  <Select 
                    value={company?.size || ''} 
                    onValueChange={(value) => setCompany({...company, size: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Hajmni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-10">1-10 xodim</SelectItem>
                      <SelectItem value="11-50">11-50 xodim</SelectItem>
                      <SelectItem value="51-200">51-200 xodim</SelectItem>
                      <SelectItem value="201-500">201-500 xodim</SelectItem>
                      <SelectItem value="500+">500+ xodim</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Tashkil etilgan yil</Label>
                  <Input
                    value={company?.founded || ''}
                    onChange={(e) => setCompany({...company, founded: e.target.value})}
                    placeholder="2020"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Manzil</Label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input
                    value={company?.address?.street || ''}
                    onChange={(e) => setCompany({
                      ...company, 
                      address: {...company.address, street: e.target.value}
                    })}
                    placeholder="Ko'cha va uy raqami"
                  />
                  <Input
                    value={company?.address?.city || ''}
                    onChange={(e) => setCompany({
                      ...company, 
                      address: {...company.address, city: e.target.value}
                    })}
                    placeholder="Shahar"
                  />
                  <Input
                    value={company?.address?.country || ''}
                    onChange={(e) => setCompany({
                      ...company, 
                      address: {...company.address, country: e.target.value}
                    })}
                    placeholder="Mamlakat"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Ijtimoiy tarmoqlar</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Linkedin className="h-4 w-4 text-blue-600" />
                    <Input
                      value={company?.socialMedia?.linkedin || ''}
                      onChange={(e) => setCompany({
                        ...company,
                        socialMedia: {...company.socialMedia, linkedin: e.target.value}
                      })}
                      placeholder="LinkedIn URL"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Facebook className="h-4 w-4 text-blue-600" />
                    <Input
                      value={company?.socialMedia?.facebook || ''}
                      onChange={(e) => setCompany({
                        ...company,
                        socialMedia: {...company.socialMedia, facebook: e.target.value}
                      })}
                      placeholder="Facebook URL"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-blue-400" />
                    <Input
                      value={company?.socialMedia?.twitter || ''}
                      onChange={(e) => setCompany({
                        ...company,
                        socialMedia: {...company.socialMedia, twitter: e.target.value}
                      })}
                      placeholder="Twitter URL"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-pink-600" />
                    <Input
                      value={company?.socialMedia?.instagram || ''}
                      onChange={(e) => setCompany({
                        ...company,
                        socialMedia: {...company.socialMedia, instagram: e.target.value}
                      })}
                      placeholder="Instagram URL"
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

        {/* Culture Tab */}
        <TabsContent value="culture">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle>Kompaniya madaniyati</CardTitle>
              <CardDescription>
                Ish muhiti va madaniyat haqida ma'lumot
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Ish madaniyati</Label>
                <Textarea
                  value={company?.culture || ''}
                  onChange={(e) => setCompany({...company, culture: e.target.value})}
                  placeholder="Kompaniyadagi ish muhiti va madaniyat haqida yozing..."
                  className="min-h-32"
                />
              </div>

              <div className="space-y-4">
                <Label>Kompaniya qiymatlari</Label>
                <div className="space-y-2">
                  {company?.values?.map((value: string, index: number) => (
                    <div key={index} className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      <Input
                        value={value}
                        onChange={(e) => {
                          const newValues = [...company.values];
                          newValues[index] = e.target.value;
                          setCompany({...company, values: newValues});
                        }}
                        placeholder="Qiymat nomi"
                      />
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          const newValues = company.values.filter((_: any, i: number) => i !== index);
                          setCompany({...company, values: newValues});
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    onClick={() => {
                      const newValues = [...(company.values || []), ''];
                      setCompany({...company, values: newValues});
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Qiymat qo'shish
                  </Button>
                </div>
              </div>

              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                O'zgarishlarni saqlash
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Benefits Tab */}
        <TabsContent value="benefits">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle>Xodimlar uchun imtiyozlar</CardTitle>
              <CardDescription>
                Kompaniya taklif etadigan imtiyozlar va qulayliklar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {company?.benefits?.map((benefit: string, index: number) => (
                  <div key={index} className="flex items-center gap-2 p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border border-green-200 dark:border-gray-600">
                    <Star className="h-5 w-5 text-green-600 flex-shrink-0" />
                    {editing ? (
                      <div className="flex items-center gap-2 flex-1">
                        <Input
                          value={benefit}
                          onChange={(e) => {
                            const newBenefits = [...company.benefits];
                            newBenefits[index] = e.target.value;
                            setCompany({...company, benefits: newBenefits});
                          }}
                          placeholder="Imtiyoz nomi"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            const newBenefits = company.benefits.filter((_: any, i: number) => i !== index);
                            setCompany({...company, benefits: newBenefits});
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      <span className="font-medium">{benefit}</span>
                    )}
                  </div>
                ))}
              </div>

              {editing && (
                <Button
                  variant="outline"
                  onClick={() => {
                    const newBenefits = [...(company.benefits || []), ''];
                    setCompany({...company, benefits: newBenefits});
                  }}
                  className="w-full"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Yangi imtiyoz qo'shish
                </Button>
              )}

              {editing && (
                <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                  O'zgarishlarni saqlash
                </Button>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Offices Tab */}
        <TabsContent value="offices">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Ofis joylashuvi</CardTitle>
                    <CardDescription>
                      Kompaniya ofislari va filiallar
                    </CardDescription>
                  </div>
                  <Button size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Ofis qo'shish
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {company?.offices?.map((office: any) => (
                    <div key={office._id} className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border border-blue-200 dark:border-gray-600">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-lg flex items-center gap-2">
                            {office.name}
                            {office.isHeadquarters && (
                              <Badge className="bg-blue-100 text-blue-800">
                                Bosh ofis
                              </Badge>
                            )}
                          </h4>
                          <p className="text-sm text-muted-foreground">
                            {office.address}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {office.city}, {office.country}
                          </p>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>{office.employeeCount} xodim</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Team Tab */}
        <TabsContent value="team">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Jamoa a'zolari</CardTitle>
                    <CardDescription>
                      Xodimlar va ularning fikrlari
                    </CardDescription>
                  </div>
                  <Button size="sm" variant="outline">
                    <Plus className="h-4 w-4 mr-2" />
                    Xodim qo'shish
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {company?.employees?.map((employee: any) => (
                    <div key={employee._id} className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border border-purple-200 dark:border-gray-600">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200">
                          {employee.photo ? (
                            <img 
                              src={employee.photo} 
                              alt={employee.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold">
                              {employee.name[0]}
                            </div>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{employee.name}</h4>
                          <p className="text-sm text-purple-600 font-medium">{employee.position}</p>
                          <p className="text-xs text-muted-foreground">{employee.department}</p>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      {employee.testimonial && (
                        <blockquote className="text-sm text-muted-foreground italic border-l-2 border-purple-300 pl-3">
                          "{employee.testimonial}"
                        </blockquote>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}