import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import {
  MessageCircle,
  Clock,
  CheckCircle,
  AlertTriangle,
  BookOpen,
  Play,
  FileText,
  Lightbulb,
  Target
} from 'lucide-react';

export function Interview() {
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>({});

  const handleCheckChange = (id: string, checked: boolean) => {
    setCheckedItems(prev => ({ ...prev, [id]: checked }));
  };

  const interviewQuestions = [
    {
      category: 'Umumiy savollar',
      questions: [
        'O\'zingiz haqingizda gapirib bering',
        'Nega bizning kompaniyamizni tanladingiz?',
        'Sizning kuchli va zaif tomonlaringiz nima?',
        '5 yildan keyin o\'zingizni qayerda ko\'rasiz?'
      ]
    },
    {
      category: 'Texnik savollar',
      questions: [
        'React da state va props orasidagi farq nima?',
        'JavaScript da closure nima?',
        'RESTful API nima va qanday ishlaydi?',
        'Git da merge va rebase orasidagi farq nima?'
      ]
    },
    {
      category: 'Situatsion savollar',
      questions: [
        'Qiyin loyiha bilan qanday kurashgansiz?',
        'Jamoa a\'zosi bilan kelishmovchilik bo\'lsa nima qilasiz?',
        'Deadline yetib kelayotganda qanday harakat qilasiz?',
        'Yangi texnologiyani qanday o\'rganasiz?'
      ]
    }
  ];

  const checklistItems = [
    { id: '1', text: 'CV va portfolio tayyorlash', category: 'Hujjatlar' },
    { id: '2', text: 'Kompaniya haqida ma\'lumot to\'plash', category: 'Tadqiqot' },
    { id: '3', text: 'Kiyim-kechak tayyorlash', category: 'Tashqi ko\'rinish' },
    { id: '4', text: 'Texnik savollarni takrorlash', category: 'Tayyorgarlik' },
    { id: '5', text: 'Savollar ro\'yxatini tayyorlash', category: 'Savollar' },
    { id: '6', text: 'Internet va kamera tekshirish', category: 'Texnika' },
    { id: '7', text: 'Sokin joy tanlash', category: 'Muhit' },
    { id: '8', text: 'Vaqtni rejalashtirish', category: 'Vaqt' }
  ];

  const commonMistakes = [
    {
      title: 'Kech kelish',
      description: 'Intervyuga kech kelish yoki ulanish',
      solution: 'Vaqtdan 10-15 daqiqa oldin tayyor bo\'ling'
    },
    {
      title: 'Kompaniya haqida bilmaslik',
      description: 'Kompaniya faoliyati haqida ma\'lumot yo\'qligi',
      solution: 'Kompaniya veb-sayti va yangiliklarini o\'rganing'
    },
    {
      title: 'Savolsiz qolish',
      description: 'Intervyuer savollariga savol bermay qolish',
      solution: 'Oldindan savollar ro\'yxatini tayyorlang'
    },
    {
      title: 'Juda qisqa javoblar',
      description: 'Savollarга bir-ikki so\'z bilan javob berish',
      solution: 'Misollar va tajribalar bilan javoblarni boyiting'
    },
    {
      title: 'Salbiy gapirish',
      description: 'Oldingi ish joyi haqida salbiy gapirish',
      solution: 'Har doim ijobiy yoki neytral bo\'ling'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Suhbatga tayyorgarlik</h1>
        <p className="text-indigo-100">
          Muvaffaqiyatli intervyu uchun to'liq tayyorgarlik ko'ring
        </p>
      </div>

      <Tabs defaultValue="questions" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="questions">Savollar</TabsTrigger>
          <TabsTrigger value="checklist">Chek-ro'yxat</TabsTrigger>
          <TabsTrigger value="mistakes">Xatoliklar</TabsTrigger>
          <TabsTrigger value="simulator">Simulator</TabsTrigger>
        </TabsList>

        {/* Interview Questions */}
        <TabsContent value="questions">
          <div className="space-y-6">
            {interviewQuestions.map((category, index) => (
              <Card key={index} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-blue-600" />
                    {category.category}
                  </CardTitle>
                  <CardDescription>
                    Ushbu kategoriya bo'yicha eng ko'p beriladigan savollar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {category.questions.map((question, qIndex) => (
                      <div key={qIndex} className="p-4 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 border">
                        <div className="flex items-start justify-between">
                          <p className="font-medium text-gray-900 dark:text-white">
                            {qIndex + 1}. {question}
                          </p>
                          <Button size="sm" variant="outline">
                            <Play className="h-4 w-4 mr-2" />
                            Mashq
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Preparation Checklist */}
        <TabsContent value="checklist">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-600" />
                Intervyuga tayyor bo'lish chek-ro'yxati
              </CardTitle>
              <CardDescription>
                Har bir bandni bajaring va belgilang
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(
                  checklistItems.reduce((acc, item) => {
                    if (!acc[item.category]) acc[item.category] = [];
                    acc[item.category].push(item);
                    return acc;
                  }, {} as { [key: string]: typeof checklistItems })
                ).map(([category, items]) => (
                  <div key={category} className="space-y-3">
                    <h4 className="font-semibold text-lg text-gray-900 dark:text-white">
                      {category}
                    </h4>
                    <div className="space-y-2">
                      {items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border">
                          <Checkbox
                            id={item.id}
                            checked={checkedItems[item.id] || false}
                            onCheckedChange={(checked) => handleCheckChange(item.id, checked as boolean)}
                          />
                          <label
                            htmlFor={item.id}
                            className={`text-sm font-medium cursor-pointer ${
                              checkedItems[item.id] ? 'line-through text-muted-foreground' : ''
                            }`}
                          >
                            {item.text}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-5 w-5 text-blue-600" />
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100">
                    Tayyorgarlik darajasi
                  </h4>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{
                        width: `${(Object.values(checkedItems).filter(Boolean).length / checklistItems.length) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-blue-600">
                    {Object.values(checkedItems).filter(Boolean).length}/{checklistItems.length}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Common Mistakes */}
        <TabsContent value="mistakes">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-red-600" />
                Top 5 xatoliklar
              </CardTitle>
              <CardDescription>
                Intervyuda eng ko'p uchraydigan xatoliklar va ulardan qanday qochish
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {commonMistakes.map((mistake, index) => (
                  <div key={index} className="p-4 rounded-lg bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 border border-red-200 dark:border-red-800">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/40 flex items-center justify-center flex-shrink-0">
                        <span className="text-red-600 font-bold text-sm">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-red-900 dark:text-red-100 mb-1">
                          {mistake.title}
                        </h4>
                        <p className="text-sm text-red-700 dark:text-red-300 mb-2">
                          {mistake.description}
                        </p>
                        <div className="flex items-start gap-2">
                          <Lightbulb className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <p className="text-sm text-green-700 dark:text-green-300 font-medium">
                            {mistake.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Interview Simulator */}
        <TabsContent value="simulator">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-purple-600" />
                Intervyu simulatori
              </CardTitle>
              <CardDescription>
                Real intervyu sharoitida mashq qiling
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 text-center">
                  <Clock className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-blue-900 dark:text-blue-100 mb-2">
                    Qisqa intervyu
                  </h4>
                  <p className="text-sm text-blue-700 dark:text-blue-300 mb-4">
                    15 daqiqa, 5 ta savol
                  </p>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Boshlash
                  </Button>
                </div>

                <div className="p-6 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 border border-green-200 dark:border-green-800 text-center">
                  <MessageCircle className="h-8 w-8 text-green-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-green-900 dark:text-green-100 mb-2">
                    To'liq intervyu
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mb-4">
                    45 daqiqa, 15 ta savol
                  </p>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Boshlash
                  </Button>
                </div>

                <div className="p-6 rounded-lg bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 border border-purple-200 dark:border-purple-800 text-center">
                  <FileText className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-purple-900 dark:text-purple-100 mb-2">
                    Texnik intervyu
                  </h4>
                  <p className="text-sm text-purple-700 dark:text-purple-300 mb-4">
                    60 daqiqa, kod yozish
                  </p>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Boshlash
                  </Button>
                </div>
              </div>

              <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-6 rounded-lg border">
                <h4 className="font-semibold mb-4">Oxirgi natijalar:</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border">
                    <div>
                      <span className="font-medium">Qisqa intervyu</span>
                      <p className="text-sm text-muted-foreground">Bugun, 14:30</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">85%</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-gray-800 border">
                    <div>
                      <span className="font-medium">Texnik intervyu</span>
                      <p className="text-sm text-muted-foreground">Kecha, 16:45</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800">72%</Badge>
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