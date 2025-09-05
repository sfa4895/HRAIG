import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users } from 'lucide-react';

export function HiringProcess() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Hiring jarayoni</h1>
        <p className="text-indigo-100">
          Ishga olish jarayonini boshqaring
        </p>
      </div>

      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-indigo-600" />
            Bu sahifa ishlab chiqilmoqda
          </CardTitle>
          <CardDescription>
            Hiring jarayoni sahifasi tez orada tayyor bo'ladi
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => window.history.back()}>
            Orqaga qaytish
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}