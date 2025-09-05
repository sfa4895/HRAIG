import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Star,
  Plus,
  Edit,
  Trash2,
  Calendar,
  Building,
  GraduationCap,
  Code,
  Globe
} from 'lucide-react';
import { getUserProfile, updateUserProfile } from '@/api/profile';
import { useToast } from '@/hooks/useToast';

export function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getUserProfile();
        setProfile((response as any).profile);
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

    fetchProfile();
  }, [toast]);

  const handleSave = async () => {
    try {
      await updateUserProfile(profile);
      setEditing(false);
      toast({
        title: "Muvaffaqiyat",
        description: "Profil muvaffaqiyatli yangilandi!",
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

  const getSkillColor = (level: number) => {
    if (level >= 4) return 'bg-green-500';
    if (level >= 3) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
                {profile?.firstName?.[0]}{profile?.lastName?.[0]}
              </div>
              <div>
                <CardTitle className="text-2xl">
                  {profile?.firstName} {profile?.lastName}
                </CardTitle>
                <CardDescription className="text-lg">
                  {profile?.title}
                </CardDescription>
                <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {profile?.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    {profile?.email}
                  </div>
                  <div className="flex items-center gap-1">
                    <Phone className="h-4 w-4" />
                    {profile?.phone}
                  </div>
                </div>
              </div>
            </div>
            <Button 
              onClick={() => setEditing(!editing)}
              variant={editing ? "secondary" : "outline"}
            >
              <Edit className="h-4 w-4 mr-2" />
              {editing ? "Bekor qilish" : "Tahrirlash"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <Label>Bio</Label>
              {editing ? (
                <Textarea
                  value={profile?.bio || ''}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  placeholder="O'zingiz haqingizda qisqacha ma'lumot..."
                  className="mt-1"
                />
              ) : (
                <p className="text-sm text-muted-foreground mt-1">
                  {profile?.bio || "Bio qo'shilmagan"}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">Profil to'ldirilganligi:</span>
                <span className="text-sm text-blue-600 font-semibold">
                  {profile?.completionPercentage}%
                </span>
              </div>
              <Progress value={profile?.completionPercentage} className="flex-1 max-w-xs" />
            </div>

            {editing && (
              <div className="flex gap-2 pt-4">
                <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">
                  Saqlash
                </Button>
                <Button variant="outline" onClick={() => setEditing(false)}>
                  Bekor qilish
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Profile Sections */}
      <Tabs defaultValue="skills" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="skills">Ko'nikmalar</TabsTrigger>
          <TabsTrigger value="experience">Tajriba</TabsTrigger>
          <TabsTrigger value="education">Ta'lim</TabsTrigger>
          <TabsTrigger value="projects">Loyihalar</TabsTrigger>
          <TabsTrigger value="languages">Tillar</TabsTrigger>
        </TabsList>

        {/* Skills Tab */}
        <TabsContent value="skills">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-600" />
                    Ko'nikmalar
                  </CardTitle>
                  <CardDescription>
                    Sizning professional ko'nikmalaringiz va darajangiz
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Qo'shish
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile?.skills?.map((skill: any) => (
                  <div key={skill._id} className="p-4 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{skill.name}</h4>
                      <div className="flex items-center gap-2">
                        {skill.verified && (
                          <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                            Tasdiqlangan
                          </Badge>
                        )}
                        <Button size="sm" variant="ghost">
                          <Edit className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={skill.level * 20} className="flex-1" />
                      <span className="text-sm text-muted-foreground">
                        {skill.level}/5
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Experience Tab */}
        <TabsContent value="experience">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Building className="h-5 w-5 text-blue-600" />
                    Ish tajribasi
                  </CardTitle>
                  <CardDescription>
                    Sizning professional ish tajribangiz
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Qo'shish
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {profile?.experience?.map((exp: any) => (
                  <div key={exp._id} className="relative pl-6 border-l-2 border-blue-200 dark:border-blue-800">
                    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 p-4 rounded-lg border">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-semibold text-lg">{exp.position}</h4>
                          <p className="text-blue-600 font-medium">{exp.company}</p>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(exp.startDate).toLocaleDateString('uz-UZ')} - 
                          {exp.current ? ' Hozir' : ` ${new Date(exp.endDate).toLocaleDateString('uz-UZ')}`}
                        </span>
                        {exp.current && (
                          <Badge variant="secondary" className="text-xs">
                            Joriy
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Education Tab */}
        <TabsContent value="education">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <GraduationCap className="h-5 w-5 text-green-600" />
                    Ta'lim
                  </CardTitle>
                  <CardDescription>
                    Sizning ta'lim ma'lumotlaringiz
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Qo'shish
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profile?.education?.map((edu: any) => (
                  <div key={edu._id} className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border border-green-100 dark:border-gray-600">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-lg">{edu.degree}</h4>
                        <p className="text-green-600 font-medium">{edu.institution}</p>
                        <p className="text-sm text-muted-foreground">{edu.field}</p>
                      </div>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>
                        {new Date(edu.startDate).toLocaleDateString('uz-UZ')} - 
                        {new Date(edu.endDate).toLocaleDateString('uz-UZ')}
                      </span>
                      {edu.gpa && (
                        <Badge variant="outline" className="text-xs">
                          GPA: {edu.gpa}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Projects Tab */}
        <TabsContent value="projects">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Code className="h-5 w-5 text-purple-600" />
                    Loyihalar
                  </CardTitle>
                  <CardDescription>
                    Sizning portfolio loyihalaringiz
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Qo'shish
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {profile?.projects?.map((project: any) => (
                  <div key={project._id} className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border border-purple-100 dark:border-gray-600">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-lg">{project.title}</h4>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies?.map((tech: string, index: number) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(project.startDate).toLocaleDateString('uz-UZ')}
                          {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString('uz-UZ')}`}
                        </span>
                      </div>
                      {project.url && (
                        <Button size="sm" variant="outline" asChild>
                          <a href={project.url} target="_blank" rel="noopener noreferrer">
                            Ko'rish
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Languages Tab */}
        <TabsContent value="languages">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5 text-indigo-600" />
                    Til bilish darajasi
                  </CardTitle>
                  <CardDescription>
                    Sizning til ko'nikmalaringiz
                  </CardDescription>
                </div>
                <Button size="sm" variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Qo'shish
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {profile?.languages?.map((lang: any) => (
                  <div key={lang._id} className="p-4 rounded-lg bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 border border-indigo-100 dark:border-gray-600 text-center">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold">{lang.name}</h4>
                      <Button size="sm" variant="ghost">
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                    <Badge variant="secondary" className="bg-indigo-100 text-indigo-800">
                      {lang.level}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}