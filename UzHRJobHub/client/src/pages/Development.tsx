import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  TrendingUp,
  BookOpen,
  Award,
  Clock,
  Star,
  Play,
  CheckCircle,
  Target,
  Calendar,
  Users
} from 'lucide-react';

export function Development() {
  const [selectedPath, setSelectedPath] = useState<string | null>(null);

  const developmentPaths = [
    {
      id: 'conservative',
      title: 'Konservativ',
      description: 'Sekin va barqaror rivojlanish',
      duration: '6-12 oy',
      timeCommitment: '2-3 soat/hafta',
      features: [
        'Asosiy ko\'nikmalarni mustahkamlash',
        'Sekin va barqaror o\'sish',
        'Kam stress va bosim',
        'Ishdan keyin o\'qish'
      ],
      courses: [
        { title: 'JavaScript Fundamentals', duration: '20 soat', difficulty: 'Oson' },
        { title: 'React Basics', duration: '25 soat', difficulty: 'Oson' }
      ],
      color: 'blue'
    },
    {
      id: 'balanced',
      title: 'Balansli',
      description: 'Muvozanatli yondashuv',
      duration: '3-6 oy',
      timeCommitment: '4-6 soat/hafta',
      features: [
        'Nazariya va amaliyot muvozanati',
        'Haftasiga bir necha mashg\'ulot',
        'Loyihalar bilan mustahkamlash',
        'Mentorlik yordami'
      ],
      courses: [
        { title: 'Full Stack Development', duration: '40 soat', difficulty: 'O\'rtacha' },
        { title: 'Database Design', duration: '30 soat', difficulty: 'O\'rtacha' }
      ],
      color: 'green',
      recommended: true
    },
    {
      id: 'accelerated',
      title: 'Tezlashtirilgan',
      description: 'Intensiv rivojlanish',
      duration: '1-3 oy',
      timeCommitment: '10+ soat/hafta',
      features: [
        'Intensiv bootcamp formatida',
        'Kundalik mashg\'ulotlar',
        'Tez natija olish',
        'Kuchli motivatsiya kerak'
      ],
      courses: [
        { title: 'Intensive Bootcamp', duration: '120 soat', difficulty: 'Qiyin' },
        { title: 'Advanced Patterns', duration: '60 soat', difficulty: 'Qiyin' }
      ],
      color: 'purple'
    }
  ];

  const recommendedCourses = [
    {
      id: '1',
      title: 'Advanced React Patterns',
      provider: 'TechEdu',
      duration: '40 soat',
      rating: 4.8,
      students: 1250,
      price: 'Bepul',
      level: 'Ilg\'or',
      description: 'React da ilg\'or usullar va pattern\'larni o\'rganing',
      skills: ['React', 'JavaScript', 'State Management'],
      relevance: 95
    },
    {
      id: '2',
      title: 'Node.js Backend Development',
      provider: 'CodeAcademy',
      duration: '60 soat',
      rating: 4.6,
      students: 890,
      price: '299,000 so\'m',
      level: 'O\'rtacha',
      description: 'Node.js bilan professional backend yaratishni o\'rganing',
      skills: ['Node.js', 'Express', 'MongoDB'],
      relevance: 88
    },
    {
      id: '3',
      title: 'TypeScript Fundamentals',
      provider: 'DevSkills',
      duration: '25 soat',
      rating: 4.9,
      students: 2100,
      price: 'Bepul',
      level: 'Boshlang\'ich',
      description: 'TypeScript asoslarini o\'rganing va loyihalaringizda qo\'llang',
      skills: ['TypeScript', 'JavaScript', 'Type Safety'],
      relevance: 92
    }
  ];

  const getPathColor = (color: string) => {
    const colors = {
      blue: 'from-blue-50 to-indigo-50 border-blue-200 dark:from-blue-900/20 dark:to-indigo-900/20 dark:border-blue-800',
      green: 'from-green-50 to-emerald-50 border-green-200 dark:from-green-900/20 dark:to-emerald-900/20 dark:border-green-800',
      purple: 'from-purple-50 to-pink-50 border-purple-200 dark:from-purple-900/20 dark:to-pink-900/20 dark:border-purple-800'
    };
    return colors[color as keyof typeof colors];
  };

  const getButtonColor = (color: string) => {
    const colors = {
      blue: 'bg-blue-600 hover:bg-blue-700',
      green: 'bg-green-600 hover:bg-green-700',
      purple: 'bg-purple-600 hover:bg-purple-700'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Rivojlanish reja</h1>
        <p className="text-emerald-100">
          Sizning maqsadlaringizga mos rivojlanish yo'lini tanlang
        </p>
      </div>

      <Tabs defaultValue="paths" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="paths">Rivojlanish yo'llari</TabsTrigger>
          <TabsTrigger value="courses">Tavsiya kurslar</TabsTrigger>
          <TabsTrigger value="progress">Mening rivojlanishim</TabsTrigger>
        </TabsList>

        {/* Development Paths */}
        <TabsContent value="paths">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-600" />
                  Rivojlanish yo'lini tanlang
                </CardTitle>
                <CardDescription>
                  Sizning vaqt va maqsadlaringizga mos yo'lni tanlang
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {developmentPaths.map((path) => (
                <Card
                  key={path.id}
                  className={`bg-gradient-to-r ${getPathColor(path.color)} shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer ${
                    selectedPath === path.id ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                  } ${path.recommended ? 'ring-2 ring-green-500 ring-offset-2' : ''}`}
                  onClick={() => setSelectedPath(path.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-xl">{path.title}</CardTitle>
                      {path.recommended && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          <Star className="h-3 w-3 mr-1" />
                          Tavsiya
                        </Badge>
                      )}
                    </div>
                    <CardDescription className="text-base">
                      {path.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{path.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{path.timeCommitment}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h5 className="font-medium">Xususiyatlari:</h5>
                      <ul className="text-sm space-y-1">
                        {path.features.map((feature, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h5 className="font-medium">Kurslar:</h5>
                      <div className="space-y-1">
                        {path.courses.map((course, index) => (
                          <div key={index} className="text-sm p-2 rounded bg-white/40 dark:bg-gray-800/40">
                            <div className="flex items-center justify-between">
                              <span className="font-medium">{course.title}</span>
                              <Badge variant="outline" className="text-xs">
                                {course.difficulty}
                              </Badge>
                            </div>
                            <span className="text-muted-foreground">{course.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Button className={`w-full ${getButtonColor(path.color)}`}>
                      {selectedPath === path.id ? 'Tanlangan' : 'Tanlash'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {selectedPath && (
              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-blue-600" />
                    Sizning rivojlanish rejangiz
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600 mb-1">
                        {developmentPaths.find(p => p.id === selectedPath)?.duration}
                      </div>
                      <p className="text-sm text-muted-foreground">Davomiyligi</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600 mb-1">
                        {developmentPaths.find(p => p.id === selectedPath)?.courses.length}
                      </div>
                      <p className="text-sm text-muted-foreground">Kurslar soni</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600 mb-1">
                        {developmentPaths.find(p => p.id === selectedPath)?.timeCommitment}
                      </div>
                      <p className="text-sm text-muted-foreground">Haftalik vaqt</p>
                    </div>
                  </div>
                  <Button className="w-full mt-6 bg-blue-600 hover:bg-blue-700">
                    Rejani boshlash
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        {/* Recommended Courses */}
        <TabsContent value="courses">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                  Sizga tavsiya etiladigan kurslar
                </CardTitle>
                <CardDescription>
                  Sizning ko'nikmalaringiz va maqsadlaringizga mos kurslar
                </CardDescription>
              </CardHeader>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {recommendedCourses.map((course) => (
                <Card key={course.id} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{course.title}</CardTitle>
                        <CardDescription>{course.provider}</CardDescription>
                      </div>
                      <Badge className="bg-green-100 text-green-800">
                        {course.relevance}% mos
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {course.description}
                    </p>

                    <div className="flex flex-wrap gap-1">
                      {course.skills.map((skill, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Award className="h-4 w-4" />
                        <span>{course.level}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-semibold text-lg text-green-600">
                        {course.price}
                      </span>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Play className="h-4 w-4 mr-2" />
                          Ko'rish
                        </Button>
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          Boshlash
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Progress Tracking */}
        <TabsContent value="progress">
          <div className="space-y-6">
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  Mening rivojlanishim
                </CardTitle>
                <CardDescription>
                  Sizning o'sish dinamikangiz va erishgan yutuqlaringiz
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
                    <p className="text-sm text-muted-foreground">Tugallangan kurslar</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">120</div>
                    <p className="text-sm text-muted-foreground">O'qish soatlari</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">5</div>
                    <p className="text-sm text-muted-foreground">Yangi ko'nikmalar</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Joriy kurslar</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Advanced React Patterns</h4>
                      <Badge variant="secondary">Faol</Badge>
                    </div>
                    <Progress value={65} className="mb-2" />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>65% tugallandi</span>
                      <span>14 soat qoldi</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border bg-white/40 dark:bg-gray-800/40">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">TypeScript Fundamentals</h4>
                      <Badge variant="secondary">Faol</Badge>
                    </div>
                    <Progress value={30} className="mb-2" />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>30% tugallandi</span>
                      <span>18 soat qoldi</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle>Oxirgi yutuqlar</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                    <Award className="h-8 w-8 text-green-600" />
                    <div>
                      <h4 className="font-medium">JavaScript Expert</h4>
                      <p className="text-sm text-muted-foreground">3 kun oldin</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                    <CheckCircle className="h-8 w-8 text-blue-600" />
                    <div>
                      <h4 className="font-medium">React Basics tugallandi</h4>
                      <p className="text-sm text-muted-foreground">1 hafta oldin</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-lg bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800">
                    <Star className="h-8 w-8 text-purple-600" />
                    <div>
                      <h4 className="font-medium">100 soat o'qish</h4>
                      <p className="text-sm text-muted-foreground">2 hafta oldin</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}