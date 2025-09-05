import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import {
  BookOpen,
  Lightbulb,
  Target,
  Calendar,
  TrendingUp,
  Users,
  Award,
  FileText,
  Clock,
  Star,
  Brain,
  Microscope,
  Globe,
  Zap,
  BarChart3,
  MessageSquare
} from 'lucide-react';
import { getResearchRecommendations, getResearchProjects } from '../../api/research';
import { ResearchRecommendation, ResearchProject } from '../../types/research';
import { useToast } from '../../hooks/useToast';
import { useNavigate } from 'react-router-dom';

export function ResearchDashboard() {
  const [recommendations, setRecommendations] = useState<ResearchRecommendation[]>([]);
  const [projects, setProjects] = useState<ResearchProject[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [recResponse, projectsResponse] = await Promise.all([
        getResearchRecommendations(),
        getResearchProjects()
      ]);
      setRecommendations(recResponse.recommendations);
      setProjects(projectsResponse.projects);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось загрузить данные панели управления',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'publication': return <FileText className="h-4 w-4" />;
      case 'grant': return <Award className="h-4 w-4" />;
      case 'collaboration': return <Users className="h-4 w-4" />;
      case 'conference': return <Calendar className="h-4 w-4" />;
      case 'methodology': return <Microscope className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  const getStageProgress = (stage: string) => {
    switch (stage) {
      case 'planning': return 20;
      case 'data_collection': return 40;
      case 'analysis': return 60;
      case 'writing': return 80;
      case 'review': return 95;
      default: return 0;
    }
  };

  const getStageLabel = (stage: string) => {
    switch (stage) {
      case 'planning': return 'Планирование';
      case 'data_collection': return 'Сбор данных';
      case 'analysis': return 'Анализ';
      case 'writing': return 'Написание';
      case 'review': return 'Рецензирование';
      default: return stage;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Цифровой научный руководитель
          </h1>
          <p className="text-muted-foreground mt-2">
            Ваш персональный ИИ-помощник для научных исследований
          </p>
        </div>
        <div className="flex gap-3">
          <Button 
            onClick={() => navigate('/chat')}
            className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700"
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            ИИ-Консультант
          </Button>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
            <Lightbulb className="h-4 w-4 mr-2" />
            Генерировать идеи
          </Button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 cursor-pointer hover:shadow-lg transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-700">ИИ-Помощник</h3>
                <p className="text-xs text-blue-600">Задать вопрос</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 cursor-pointer hover:shadow-lg transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-green-700">Анализ текста</h3>
                <p className="text-xs text-green-600">Проверить статью</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 cursor-pointer hover:shadow-lg transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
                <Zap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-purple-700">Генерация идей</h3>
                <p className="text-xs text-purple-600">Новые гипотезы</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200 cursor-pointer hover:shadow-lg transition-all">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center">
                <Globe className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-orange-700">Поиск партнеров</h3>
                <p className="text-xs text-orange-600">Коллаборации</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Активные проекты</CardTitle>
            <Target className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{projects.length}</div>
            <p className="text-xs text-blue-600">+1 за последний месяц</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Публикации</CardTitle>
            <BookOpen className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">12</div>
            <p className="text-xs text-green-600">+3 за этот год</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Цитирования</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">156</div>
            <p className="text-xs text-purple-600">+23 за месяц</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">ИИ-Консультации</CardTitle>
            <Brain className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-700">47</div>
            <p className="text-xs text-orange-600">За этот месяц</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="recommendations">Рекомендации</TabsTrigger>
          <TabsTrigger value="projects">Проекты</TabsTrigger>
          <TabsTrigger value="analytics">Аналитика</TabsTrigger>
          <TabsTrigger value="tools">Инструменты</TabsTrigger>
        </TabsList>

        <TabsContent value="recommendations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Персональные рекомендации ИИ
              </CardTitle>
              <CardDescription>
                Ваш цифровой научный руководитель подобрал актуальные материалы и возможности
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendations.map((rec) => (
                <div key={rec._id} className="flex items-start gap-4 p-4 rounded-lg border bg-card/50 hover:bg-accent/50 transition-colors">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                    {getRecommendationIcon(rec.type)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{rec.title}</h4>
                      <Badge variant="secondary">
                        {Math.round(rec.relevanceScore * 100)}% релевантность
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>Источник: {rec.source}</span>
                      {rec.deadline && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Дедлайн: {rec.deadline.toLocaleDateString('ru-RU')}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Подробнее
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-blue-500" />
                Текущие исследования
              </CardTitle>
              <CardDescription>
                Отслеживайте прогресс ваших научных проектов с помощью ИИ-анализа
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {projects.map((project) => (
                <div key={project._id} className="space-y-4 p-4 rounded-lg border bg-card/50">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-lg">{project.title}</h4>
                      <p className="text-sm text-muted-foreground">{project.description}</p>
                    </div>
                    <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                      {getStageLabel(project.stage)}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Прогресс проекта</span>
                      <span>{getStageProgress(project.stage)}%</span>
                    </div>
                    <Progress value={getStageProgress(project.stage)} className="h-2" />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {project.deadline && (
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {project.deadline.toLocaleDateString('ru-RU')}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {project.collaborators.length} соавторов
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        ИИ-Анализ
                      </Button>
                      <Button variant="outline" size="sm">
                        Открыть проект
                      </Button>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Статистика публикаций
                </CardTitle>
                <CardDescription>Динамика ваших научных публикаций с ИИ-анализом</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  График публикаций по годам
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Области исследований</CardTitle>
                <CardDescription>Распределение по научным направлениям</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Диаграмма областей исследований
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Тренды в вашей области</CardTitle>
                <CardDescription>ИИ-анализ актуальных направлений</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Анализ трендов
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Рекомендации по журналам</CardTitle>
                <CardDescription>Куда лучше отправить статью</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64 flex items-center justify-center text-muted-foreground">
                  Рейтинг журналов
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="tools" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  Анализ текста
                </CardTitle>
                <CardDescription>
                  Проверка стиля, структуры, соответствие стандартам
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Загрузить документ</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-yellow-500" />
                  Генератор идей
                </CardTitle>
                <CardDescription>
                  Автоматическая генерация гипотез и направлений
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Генерировать</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-500" />
                  Библиография
                </CardTitle>
                <CardDescription>
                  Управление ссылками и цитированием
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Открыть</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  Поиск коллабораций
                </CardTitle>
                <CardDescription>
                  Найти исследователей и партнеров
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Поиск</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="h-5 w-5 text-orange-500" />
                  Гранты и конкурсы
                </CardTitle>
                <CardDescription>
                  Персонализированные рекомендации
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Найти гранты</Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-lg transition-all">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-5 w-5 text-teal-500" />
                  Переводчик
                </CardTitle>
                <CardDescription>
                  Перевод научных текстов
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="w-full">Перевести</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}