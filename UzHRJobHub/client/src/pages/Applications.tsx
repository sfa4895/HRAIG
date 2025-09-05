import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  FileText,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Building,
  Calendar,
  Eye,
  MessageSquare,
  TrendingUp
} from 'lucide-react';
import { getUserApplications, updateApplicationStatus } from '@/api/applications';
import { useToast } from '@/hooks/useToast';

export function Applications() {
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const response = await getUserApplications();
        setApplications((response as any).applications);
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

    fetchApplications();
  }, [toast]);

  const getStatusColor = (status: string) => {
    const colors: { [key: string]: string } = {
      'yuborildi': 'bg-blue-100 text-blue-800 border-blue-200',
      'korib-chiqilmoqda': 'bg-yellow-100 text-yellow-800 border-yellow-200',
      'test': 'bg-purple-100 text-purple-800 border-purple-200',
      'intervyu': 'bg-indigo-100 text-indigo-800 border-indigo-200',
      'taklif': 'bg-green-100 text-green-800 border-green-200',
      'qabul': 'bg-emerald-100 text-emerald-800 border-emerald-200',
      'rad': 'bg-red-100 text-red-800 border-red-200'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'qabul': return <CheckCircle className="h-4 w-4" />;
      case 'rad': return <XCircle className="h-4 w-4" />;
      case 'intervyu': return <MessageSquare className="h-4 w-4" />;
      case 'test': return <FileText className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
      'yuborildi': 'Yuborildi',
      'korib-chiqilmoqda': 'Ko\'rib chiqilmoqda',
      'test': 'Test/Case',
      'intervyu': 'Intervyu',
      'taklif': 'Taklif',
      'qabul': 'Qabul qilindi',
      'rad': 'Rad etildi'
    };
    return statusMap[status] || status;
  };

  const getApplicationsByStatus = (status: string) => {
    return applications.filter(app => app.status === status);
  };

  const ApplicationCard = ({ application }: { application: any }) => (
    <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
              {application.company[0]}
            </div>
            <div>
              <CardTitle className="text-lg">{application.jobTitle}</CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                {application.company}
              </CardDescription>
            </div>
          </div>
          <Badge className={`${getStatusColor(application.status)} border`}>
            {getStatusIcon(application.status)}
            <span className="ml-1">{getStatusText(application.status)}</span>
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>Yuborilgan: {new Date(application.appliedDate).toLocaleDateString('uz-UZ')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>Yangilangan: {new Date(application.lastUpdate).toLocaleDateString('uz-UZ')}</span>
          </div>
        </div>

        {application.coverLetter && (
          <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
            <h5 className="font-medium text-sm mb-1">Qo'shimcha xabar:</h5>
            <p className="text-xs text-muted-foreground line-clamp-2">
              {application.coverLetter}
            </p>
          </div>
        )}

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Eye className="h-4 w-4 mr-2" />
            Batafsil
          </Button>
          {application.status === 'intervyu' && (
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
              <MessageSquare className="h-4 w-4 mr-2" />
              Tayyorgarlik
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const stats = {
    total: applications.length,
    pending: applications.filter(app => ['yuborildi', 'korib-chiqilmoqda'].includes(app.status)).length,
    interviews: applications.filter(app => app.status === 'intervyu').length,
    accepted: applications.filter(app => app.status === 'qabul').length,
    rejected: applications.filter(app => app.status === 'rad').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Mening arizalarim</h1>
        <p className="text-green-100">
          Barcha yuborgan arizalaringizni kuzatib boring
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Jami</div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
            <div className="text-sm text-muted-foreground">Kutilmoqda</div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{stats.interviews}</div>
            <div className="text-sm text-muted-foreground">Intervyu</div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{stats.accepted}</div>
            <div className="text-sm text-muted-foreground">Qabul</div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{stats.rejected}</div>
            <div className="text-sm text-muted-foreground">Rad</div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-6 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="all">Barchasi</TabsTrigger>
          <TabsTrigger value="pending">Kutilmoqda</TabsTrigger>
          <TabsTrigger value="test">Test</TabsTrigger>
          <TabsTrigger value="intervyu">Intervyu</TabsTrigger>
          <TabsTrigger value="accepted">Qabul</TabsTrigger>
          <TabsTrigger value="rejected">Rad</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {applications.map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pending">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {getApplicationsByStatus('yuborildi').concat(getApplicationsByStatus('korib-chiqilmoqda')).map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="test">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {getApplicationsByStatus('test').map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="intervyu">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {getApplicationsByStatus('intervyu').map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="accepted">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {getApplicationsByStatus('qabul').map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rejected">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {getApplicationsByStatus('rad').map((application) => (
              <ApplicationCard key={application._id} application={application} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {applications.length === 0 && (
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Hozircha arizalar yo'q</h3>
            <p className="text-muted-foreground mb-4">
              Birinchi arizangizni yuboring va karyerangizni boshlang!
            </p>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Ish qidirish
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}