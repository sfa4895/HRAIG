import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Checkbox } from '../ui/checkbox';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import {
  User,
  GraduationCap,
  Microscope,
  BookOpen,
  Target,
  Settings,
  ChevronRight,
  ChevronLeft,
  Check,
  Brain,
  Sparkles
} from 'lucide-react';
import { updateResearcherProfile } from '../../api/research';
import { useToast } from '../../hooks/useToast';

interface OnboardingData {
  name: string;
  email: string;
  country: string;
  city: string;
  languages: string[];
  educationLevel: string;
  institution: string;
  faculty: string;
  department: string;
  position: string;
  mainField: string;
  subFields: string[];
  goals: string[];
  academicWritingLevel: string;
  statisticsLevel: string;
  preferredLanguage: string;
}

interface OnboardingWizardProps {
  onComplete: () => void;
}

export function OnboardingWizard({ onComplete }: OnboardingWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedSubFields, setSelectedSubFields] = useState<string[]>([]);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<OnboardingData>();
  const { toast } = useToast();

  const steps = [
    { id: 'personal', title: 'Личные данные', icon: User },
    { id: 'academic', title: 'Академический статус', icon: GraduationCap },
    { id: 'research', title: 'Научная деятельность', icon: Microscope },
    { id: 'goals', title: 'Цели и интересы', icon: Target },
    { id: 'preferences', title: 'Настройки ИИ', icon: Brain }
  ];

  const languages = ['Русский', 'Английский', 'Узбекский', 'Немецкий', 'Французский', 'Китайский', 'Испанский'];
  const educationLevels = [
    { value: 'bachelor', label: 'Бакалавр' },
    { value: 'master', label: 'Магистр' },
    { value: 'phd', label: 'Аспирант/PhD' },
    { value: 'postdoc', label: 'Постдок' },
    { value: 'professor', label: 'Профессор' }
  ];
  const researchFields = [
    'Компьютерные науки', 'Математика', 'Физика', 'Химия', 'Биология',
    'Медицина', 'Экономика', 'Психология', 'Социология', 'История',
    'Лингвистика', 'Философия', 'Инженерия', 'Архитектура', 'Искусство'
  ];
  const subFields = [
    'Машинное обучение', 'Искусственный интеллект', 'Обработка данных',
    'Нейронные сети', 'Компьютерное зрение', 'Обработка естественного языка',
    'Биоинформатика', 'Квантовые вычисления', 'Кибербезопасность', 'Блокчейн'
  ];
  const researchGoals = [
    'Защитить диссертацию', 'Опубликоваться в Q1 журнале', 'Получить грант',
    'Найти соавторов', 'Участвовать в конференциях', 'Развить навыки',
    'Создать стартап', 'Получить патент', 'Международное сотрудничество'
  ];
  const skillLevels = [
    { value: 'beginner', label: 'Начинающий' },
    { value: 'intermediate', label: 'Средний' },
    { value: 'advanced', label: 'Продвинутый' }
  ];

  const onSubmit = async (data: OnboardingData) => {
    try {
      setLoading(true);
      const profileData = {
        ...data,
        languages: selectedLanguages,
        subFields: selectedSubFields,
        goals: selectedGoals
      };
      await updateResearcherProfile(profileData);
      toast({
        title: 'Успешно!',
        description: 'Ваш профиль создан. Добро пожаловать в систему цифрового научного руководителя!',
      });
      onComplete();
    } catch (error) {
      console.error('Error creating profile:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось создать профиль. Попробуйте еще раз.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  const toggleSelection = (item: string, list: string[], setList: (list: string[]) => void) => {
    if (list.includes(item)) {
      setList(list.filter(i => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Personal Info
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">ФИО *</Label>
                <Input
                  id="name"
                  {...register('name', { required: 'Обязательное поле' })}
                  placeholder="Иванов Иван Иванович"
                />
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email', { required: 'Обязательное поле' })}
                  placeholder="ivan@university.ru"
                />
                {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="country">Страна *</Label>
                <Input
                  id="country"
                  {...register('country', { required: 'Обязательное поле' })}
                  placeholder="Россия"
                />
              </div>
              <div>
                <Label htmlFor="city">Город *</Label>
                <Input
                  id="city"
                  {...register('city', { required: 'Обязательное поле' })}
                  placeholder="Москва"
                />
              </div>
            </div>
            <div>
              <Label>Языки, которыми владеете</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {languages.map((lang) => (
                  <Badge
                    key={lang}
                    variant={selectedLanguages.includes(lang) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleSelection(lang, selectedLanguages, setSelectedLanguages)}
                  >
                    {lang}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 1: // Academic Status
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="educationLevel">Уровень образования *</Label>
              <Select onValueChange={(value) => setValue('educationLevel', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите уровень образования" />
                </SelectTrigger>
                <SelectContent>
                  {educationLevels.map((level) => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="institution">Учебное заведение / организация *</Label>
              <Input
                id="institution"
                {...register('institution', { required: 'Обязательное поле' })}
                placeholder="МГУ им. М.В. Ломоносова"
              />
            </div>
            <div>
              <Label htmlFor="faculty">Факультет *</Label>
              <Input
                id="faculty"
                {...register('faculty', { required: 'Обязательное поле' })}
                placeholder="Факультет вычислительной математики и кибернетики"
              />
            </div>
            <div>
              <Label htmlFor="department">Кафедра / лаборатория</Label>
              <Input
                id="department"
                {...register('department')}
                placeholder="Кафедра системного программирования"
              />
            </div>
            <div>
              <Label htmlFor="position">Должность</Label>
              <Input
                id="position"
                {...register('position')}
                placeholder="Доцент, исследователь, аспирант"
              />
            </div>
          </div>
        );

      case 2: // Research Areas
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="mainField">Основная область науки *</Label>
              <Select onValueChange={(value) => setValue('mainField', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите область науки" />
                </SelectTrigger>
                <SelectContent>
                  {researchFields.map((field) => (
                    <SelectItem key={field} value={field}>
                      {field}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Подобласти / тематики исследований</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {subFields.map((field) => (
                  <Badge
                    key={field}
                    variant={selectedSubFields.includes(field) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleSelection(field, selectedSubFields, setSelectedSubFields)}
                  >
                    {field}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        );

      case 3: // Goals
        return (
          <div className="space-y-4">
            <div>
              <Label>Ваши научные цели</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {researchGoals.map((goal) => (
                  <Badge
                    key={goal}
                    variant={selectedGoals.includes(goal) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleSelection(goal, selectedGoals, setSelectedGoals)}
                  >
                    {goal}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="academicWritingLevel">Уровень академического письма</Label>
                <Select onValueChange={(value) => setValue('academicWritingLevel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите уровень" />
                  </SelectTrigger>
                  <SelectContent>
                    {skillLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="statisticsLevel">Уровень владения статистикой</Label>
                <Select onValueChange={(value) => setValue('statisticsLevel', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите уровень" />
                  </SelectTrigger>
                  <SelectContent>
                    {skillLevels.map((level) => (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 4: // AI Preferences
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="preferredLanguage">Предпочтительный язык интерфейса</Label>
              <Select onValueChange={(value) => setValue('preferredLanguage', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите язык" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ru">Русский</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="uz">O'zbekcha</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 border border-blue-200">
              <h4 className="font-medium mb-3 flex items-center gap-2">
                <Brain className="h-4 w-4 text-blue-600" />
                Настройки ИИ-помощника
              </h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Checkbox id="newPublications" defaultChecked />
                  <Label htmlFor="newPublications">Уведомления о новых публикациях в моей области</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="deadlines" defaultChecked />
                  <Label htmlFor="deadlines">Напоминания о дедлайнах и важных датах</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="grants" defaultChecked />
                  <Label htmlFor="grants">Персональные рекомендации по грантам</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="collaborations" defaultChecked />
                  <Label htmlFor="collaborations">Предложения о научном сотрудничестве</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="aiAnalysis" defaultChecked />
                  <Label htmlFor="aiAnalysis">ИИ-анализ моих исследований и текстов</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="ideaGeneration" defaultChecked />
                  <Label htmlFor="ideaGeneration">Автоматическая генерация исследовательских идей</Label>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-950 dark:to-teal-950 border border-green-200">
              <h4 className="font-medium mb-2 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-green-600" />
                Дополнительные возможности
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                Ваш цифровой научный руководитель будет:
              </p>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Анализировать тренды в вашей области исследований</li>
                <li>• Предлагать методологии и подходы к исследованию</li>
                <li>• Помогать с написанием и структурированием научных текстов</li>
                <li>• Находить релевантные публикации и источники</li>
                <li>• Рекомендовать журналы для публикации</li>
                <li>• Подбирать потенциальных соавторов и партнеров</li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-background/95 backdrop-blur-sm border border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between mb-4">
            <div>
              <CardTitle className="text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
                <Brain className="h-6 w-6 text-blue-600" />
                Цифровой научный руководитель
              </CardTitle>
              <CardDescription>
                Настройте ваш персональный ИИ-помощник для научных исследований
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Шаг {currentStep + 1} из {steps.length}</div>
              <Progress value={progress} className="w-24 mt-1" />
            </div>
          </div>

          {/* Steps Navigation */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = index === currentStep;
              const isCompleted = index < currentStep;

              return (
                <div key={step.id} className="flex items-center">
                  <div className={`
                    flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors
                    ${isActive ? 'border-primary bg-primary text-primary-foreground' :
                      isCompleted ? 'border-green-500 bg-green-500 text-white' :
                      'border-muted-foreground/30 text-muted-foreground'}
                  `}>
                    {isCompleted ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-8 h-0.5 mx-2 ${isCompleted ? 'bg-green-500' : 'bg-muted-foreground/30'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4">{steps[currentStep].title}</h3>
              {renderStepContent()}
            </div>

            <div className="flex justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Назад
              </Button>

              {currentStep === steps.length - 1 ? (
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Создание профиля...
                    </div>
                  ) : (
                    <>
                      <Brain className="h-4 w-4 mr-2" />
                      Активировать ИИ-руководителя
                      <Sparkles className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={nextStep}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Далее
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}