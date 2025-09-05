import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  Star
} from 'lucide-react';
import { getUserProfile } from '@/api/profile';
import { getJobRecommendations } from '@/api/jobs';
import { getUserApplications } from '@/api/applications';
import { useToast } from '@/hooks/useToast';

export function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, jobsRes, appsRes] = await Promise.all([
          getUserProfile(),
          getJobRecommendations(),
          getUserApplications()
        ]);
        
        setProfile((profileRes as any).profile);
        setRecommendations((jobsRes as any).jobs.slice(0, 3));
        setApplications((appsRes as any).applications.slice(0, 5));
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

    fetchData();
  }, [toast]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'qabul': return 'bg-green-500';
      case 'intervyu': return 'bg-blue-500';
      case 'test': return 'bg-yellow-500';
      case 'rad': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'yuborildi': 'Yuborildi',
      'korib-chiqilmoqda': 'Ko\'rib chiqilmoqda',
      'test': 'Test/Case',
      'intervyu': 'Intervyu',
      'taklif': 'Taklif',
      'qabul': 'Qabul',
      'rad': 'Rad etildi'
    };
    return statusMap[status] || status;
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">
          Xush kelibsiz, {profile?.firstName} {profile?.lastName}!
        </h1>
        <p className="text-blue-100 mb-4">
          Bugun sizning uchun {recommendations.length} ta yangi tavsiya va {applications.filter((app: any) => app.status === 'intervyu').length} ta intervyu bor.
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            <span>Profil to'ldirilganligi: {profile?.completionPercentage}%</span>
          </div>
          <Progress value={profile?.completionPercentage} className="w-32 bg-blue-500/20" />
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jami arizalar</CardTitle>
            <FileText className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{applications.length}</div>
            <p className="text-xs text-muted-foreground">
              +2 oxirgi haftada
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Faol intervyular</CardTitle>
            <Users className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {applications.filter((app: any) => app.status === 'intervyu').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Keyingi hafta
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Yangi tavsiyalar</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{recommendations.length}</div>
            <p className="text-xs text-muted-foreground">
              Sizning profilingizga mos
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Profil reytingi</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">4.8</div>
            <p className="text-xs text-muted-foreground">
              5 dan
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Job Recommendations */}
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-blue-600" />
              Sizga tavsiya etiladigan vakansiyalar
            </CardTitle>
            <CardDescription>
              Sizning ko'nikmalaringizga mos keluvchi ishlar
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recommendations.map((job: any) => (
              <div key={job._id} className="flex items-start justify-between p-4 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-700 border border-blue-100 dark:border-gray-600">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{job.title}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{job.company} • {job.location}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant="secondary" className="text-xs">
                      {job.matchPercentage}% mos
                    </Badge>
                    {job.remote && (
                      <Badge variant="outline" className="text-xs">
                        Masofaviy
                      </Badge>
                    )}
                  </div>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  Ko'rish
                </Button>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Barcha tavsiyalarni ko'rish
            </Button>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-green-600" />
              So'nggi arizalar
            </CardTitle>
            <CardDescription>
              Sizning oxirgi faoliyatingiz
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {applications.map((app: any) => (
              <div key={app._id} className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700 border border-green-100 dark:border-gray-600">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-white">{app.jobTitle}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{app.company}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(app.appliedDate).toLocaleDateString('uz-UZ')}
                  </p>
                </div>
                <Badge className={`${getStatusColor(app.status)} text-white`}>
                  {getStatusText(app.status)}
                </Badge>
              </div>
            ))}
            <Button variant="outline" className="w-full">
              Barcha arizalarni ko'rish
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle>Tezkor harakatlar</CardTitle>
          <CardDescription>
            Eng ko'p ishlatiladigan funksiyalar
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20 flex-col gap-2 hover:bg-blue-50 dark:hover:bg-gray-800">
              <Briefcase className="h-6 w-6" />
              <span className="text-sm">Ish qidirish</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 hover:bg-green-50 dark:hover:bg-gray-800">
              <FileText className="h-6 w-6" />
              <span className="text-sm">CV yangilash</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 hover:bg-purple-50 dark:hover:bg-gray-800">
              <TrendingUp className="h-6 w-6" />
              <span className="text-sm">Ko'nikmalar</span>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 hover:bg-yellow-50 dark:hover:bg-gray-800">
              <AlertCircle className="h-6 w-6" />
              <span className="text-sm">Yordam</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}