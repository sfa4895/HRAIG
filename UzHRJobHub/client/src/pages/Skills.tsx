import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Brain,
  Star,
  TrendingUp,
  Award,
  Target,
  BookOpen,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { getUserProfile } from '@/api/profile';
import { useToast } from '@/hooks/useToast';

export function Skills() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const skillCategories = {
    technical: profile?.skills?.filter((skill: any) => ['React', 'JavaScript', 'TypeScript', 'Node.js'].includes(skill.name)) || [],
    soft: profile?.skills?.filter((skill: any) => ['Communication', 'Leadership', 'Teamwork'].includes(skill.name)) || [],
    languages: profile?.languages || []
  };

  const getSkillLevel = (level: number) => {
    if (level >= 4) return { text: 'Mukammal', color: 'text-green-600' };
    if (level >= 3) return { text: 'Yaxshi', color: 'text-blue-600' };
    if (level >= 2) return { text: 'O\'rtacha', color: 'text-yellow-600' };
    return { text: 'Boshlang\'ich', color: 'text-red-600' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Ko'nikmalar va tahlil</h1>
        <p className="text-purple-100">
          Sizning professional ko'nikmalaringizni baholang va rivojlantiring
        </p>
      </div>

      {/* Skills Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Brain className="h-5 w-5 text-blue-600" />
              Texnik ko'nikmalar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {skillCategories.technical.length}
            </div>
            <p className="text-sm text-muted-foreground">
              O'rtacha daraja: {skillCategories.technical.length > 0 
                ? (skillCategories.technical.reduce((acc: number, skill: any) => acc + skill.level, 0) / skillCategories.technical.length).toFixed(1)
                : '0'}/5
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Award className="h-5 w-5 text-green-600" />
              Tasdiqlangan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 mb-2">
              {profile?.skills?.filter((skill: any) => skill.verified).length || 0}
            </div>
            <p className="text-sm text-muted-foreground">
              Jami {profile?.skills?.length || 0} tadan
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-purple-600" />
              Rivojlanish
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600 mb-2">
              {profile?.skills?.filter((skill: any) => skill.level < 4).length || 0}
            </div>
            <p className="text-sm text-muted-foreground">
              Yaxshilanishi mumkin
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="assessment" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="assessment">Baholash</TabsTrigger>
          <TabsTrigger value="analysis">Tahlil</TabsTrigger>
          <TabsTrigger value="recommendations">Tavsiyalar</TabsTrigger>
          <TabsTrigger value="progress">Rivojlanish</TabsTrigger>
        </TabsList>

        {/* Skills Assessment */}
        <TabsContent value="assessment">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-600" />
                  Ko'nikmalar baholash
                </CardTitle>
                <CardDescription>
                  Har bir ko'nikma uchun o'z darajangizni belgilang
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {profile?.skills?.map((skill: any) => {
                  const levelInfo = getSkillLevel(skill.level);
                  return (
                    <div key={skill._id} className="p-4 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <h4 className="font-semibold text-lg">{skill.name}</h4>
                          {skill.verified && (
                            <Badge className="bg-green-100 text-green-800 border-green-200">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Tasdiqlangan
                            </Badge>
                          )}
                        </div>
                        <span className={`font-medium ${levelInfo.color}`}>
                          {levelInfo.text}
                        </span>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span>Daraja</span>
                          <span className="font-medium">{skill.level}/5</span>
                        </div>
                        <Progress value={skill.level * 20} className="h-2" />
                      </div>

                      <div className="flex gap-2 mt-4">
                        <Button size="sm" variant="outline">
                          Test topshirish
                        </Button>
                        <Button size="sm" variant="outline">
                          Sertifikat yuklash
                        </Button>
                      </div>
                    </div>
                  );
                })}

                <Button className="w-full bg-purple-600 hover:bg-purple-700">
                  Yangi ko'nikma qo'shish
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Skills Analysis */}
        <TabsContent value="analysis">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  Kuchli tomonlar
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile?.skills?.filter((skill: any) => skill.level >= 4).map((skill: any) => (
                  <div key={skill._id} className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <Badge className="bg-green-100 text-green-800">
                      {skill.level}/5
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-orange-600" />
                  Rivojlantirish kerak
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {profile?.skills?.filter((skill: any) => skill.level < 3).map((skill: any) => (
                  <div key={skill._id} className="flex items-center justify-between p-3 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 text-orange-600" />
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <Badge className="bg-orange-100 text-orange-800">
                      {skill.level}/5
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Recommendations */}
        <TabsContent value="recommendations">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-indigo-600" />
                Rivojlanish tavsiyalari
              </CardTitle>
              <CardDescription>
                Sizning ko'nikmalaringizni yaxshilash uchun tavsiyalar
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">Konservativ</h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                    Sekin va barqaror rivojlanish
                  </p>
                  <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                    <li>• Haftasiga 2-3 soat o'qish</li>
                    <li>• Asosiy ko'nikmalarni mustahkamlash</li>
                    <li>• 6 oyda 1 ta yangi texnologiya</li>
                  </ul>
                  <Button size="sm" variant="outline" className="w-full mt-3">
                    Tanlash
                  </Button>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">Balansli</h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mb-3">
                    Muvozanatli yondashuv
                  </p>
                  <ul className="text-xs text-green-600 dark:text-green-400 space-y-1">
                    <li>• Haftasiga 4-6 soat o'qish</li>
                    <li>• Amaliy loyihalar</li>
                    <li>• 3 oyda 1 ta yangi texnologiya</li>
                  </ul>
                  <Button size="sm" className="w-full mt-3 bg-green-600 hover:bg-green-700">
                    Tanlash (Tavsiya)
                  </Button>
                </div>

                <div className="p-4 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800">
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">Tezlashtirilgan</h4>
                  <p className="text-sm text-purple-700 dark:text-purple-300 mb-3">
                    Intensiv rivojlanish
                  </p>
                  <ul className="text-xs text-purple-600 dark:text-purple-400 space-y-1">
                    <li>• Kuniga 2+ soat o'qish</li>
                    <li>• Bootcamp va intensiv kurslar</li>
                    <li>• Oyiga 1 ta yangi texnologiya</li>
                  </ul>
                  <Button size="sm" variant="outline" className="w-full mt-3">
                    Tanlash
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Tavsiya etiladigan kurslar:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                    <h5 className="font-medium mb-2">Advanced React Patterns</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      React da ilg'or usullarni o'rganing
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">40 soat</Badge>
                      <Button size="sm">Ko'rish</Button>
                    </div>
                  </div>
                  <div className="p-4 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                    <h5 className="font-medium mb-2">TypeScript Fundamentals</h5>
                    <p className="text-sm text-muted-foreground mb-2">
                      TypeScript asoslarini o'rganing
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">25 soat</Badge>
                      <Button size="sm">Ko'rish</Button>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Progress Tracking */}
        <TabsContent value="progress">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Rivojlanish kuzatuvi
              </CardTitle>
              <CardDescription>
                Sizning o'sish dinamikangiz
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold">Oxirgi 3 oyda o'sish:</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-green-50 dark:bg-green-900/20">
                      <span>React</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">3 → 4</span>
                        <TrendingUp className="h-4 w-4 text-green-600" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                      <span>TypeScript</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">2 → 3</span>
                        <TrendingUp className="h-4 w-4 text-blue-600" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold">Keyingi maqsadlar:</h4>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Node.js o'rganish</span>
                        <Badge variant="outline">3 oy</Badge>
                      </div>
                      <Progress value={30} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">30% bajarildi</p>
                    </div>
                    <div className="p-3 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">AWS sertifikati</span>
                        <Badge variant="outline">6 oy</Badge>
                      </div>
                      <Progress value={10} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">10% bajarildi</p>
                    </div>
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