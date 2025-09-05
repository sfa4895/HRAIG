import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

export function Messages() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Xabarlar</h1>
        <p className="text-blue-100">
          Ish beruvchilar bilan muloqot qiling
        </p>
      </div>

      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-blue-600" />
            Bu sahifa ishlab chiqilmoqda
          </CardTitle>
          <CardDescription>
            Xabarlar sahifasi tez orada tayyor bo'ladi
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