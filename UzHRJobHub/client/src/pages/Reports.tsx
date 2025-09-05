import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BarChart3 } from 'lucide-react';

export function Reports() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Hisobotlar</h1>
        <p className="text-emerald-100">
          Analitika va hisobotlarni ko'ring
        </p>
      </div>

      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-600" />
            Bu sahifa ishlab chiqilmoqda
          </CardTitle>
          <CardDescription>
            Hisobotlar sahifasi tez orada tayyor bo'ladi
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