import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import {
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  Users,
  Calendar,
  MapPin,
  DollarSign,
  Clock,
  BarChart3,
  Copy,
  Share2
} from 'lucide-react';
import { getJobPostings, createJobPosting, updateJobPosting, deleteJobPosting } from '@/api/jobPostings';
import { useToast } from '@/hooks/useToast';

export function JobPostings() {
  const [jobPostings, setJobPostings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<any>(null);
  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    requirements: [''],
    responsibilities: [''],
    skills: [''],
    location: '',
    salary: { min: 0, max: 0, currency: 'mln so\'m' },
    type: 'full-time',
    remote: false,
    experience: 'middle',
    deadline: '',
    status: 'draft'
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchJobPostings = async () => {
      try {
        const response = await getJobPostings();
        setJobPostings((response as any).jobPostings);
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

    fetchJobPostings();
  }, [toast]);

  const handleCreateJob = async () => {
    try {
      await createJobPosting(newJob);
      setIsCreateDialogOpen(false);
      setNewJob({
        title: '',
        description: '',
        requirements: [''],
        responsibilities: [''],
        skills: [''],
        location: '',
        salary: { min: 0, max: 0, currency: 'mln so\'m' },
        type: 'full-time',
        remote: false,
        experience: 'middle',
        deadline: '',
        status: 'draft'
      });
      toast({
        title: "Muvaffaqiyat",
        description: "Vakansiya muvaffaqiyatli yaratildi!",
      });
      // Refresh list
      const response = await getJobPostings();
      setJobPostings((response as any).jobPostings);
    } catch (error: any) {
      toast({
        title: "Xatolik",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleDeleteJob = async (id: string) => {
    try {
      await deleteJobPosting(id);
      setJobPostings(jobPostings.filter(job => job._id !== id));
      toast({
        title: "Muvaffaqiyat",
        description: "Vakansiya o'chirildi!",
      });
    } catch (error: any) {
      toast({
        title: "Xatolik",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      case 'closed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'published': return 'Faol';
      case 'draft': return 'Qoralama';
      case 'closed': return 'Yopilgan';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Vakansiya boshqaruvi</h1>
            <p className="text-green-100">
              Vakansiyalarni yarating, tahrirlang va boshqaring
            </p>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-white text-green-600 hover:bg-green-50">
                <PlusCircle className="h-4 w-4 mr-2" />
                Yangi vakansiya
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
              <DialogHeader>
                <DialogTitle>Yangi vakansiya yaratish</DialogTitle>
                <DialogDescription>
                  Vakansiya ma'lumotlarini to'ldiring
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Lavozim nomi</Label>
                    <Input
                      value={newJob.title}
                      onChange={(e) => setNewJob({...newJob, title: e.target.value})}
                      placeholder="Masalan: Senior Frontend Developer"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Joylashuv</Label>
                    <Input
                      value={newJob.location}
                      onChange={(e) => setNewJob({...newJob, location: e.target.value})}
                      placeholder="Masalan: Toshkent"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Tavsif</Label>
                  <Textarea
                    value={newJob.description}
                    onChange={(e) => setNewJob({...newJob, description: e.target.value})}
                    placeholder="Vakansiya haqida batafsil ma'lumot..."
                    className="min-h-32"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Ish turi</Label>
                    <Select value={newJob.type} onValueChange={(value) => setNewJob({...newJob, type: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">To'liq vaqt</SelectItem>
                        <SelectItem value="part-time">Yarim vaqt</SelectItem>
                        <SelectItem value="contract">Shartnoma</SelectItem>
                        <SelectItem value="internship">Amaliyot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Tajriba darajasi</Label>
                    <Select value={newJob.experience} onValueChange={(value) => setNewJob({...newJob, experience: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="junior">Junior</SelectItem>
                        <SelectItem value="middle">Middle</SelectItem>
                        <SelectItem value="senior">Senior</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Muddati</Label>
                    <Input
                      type="date"
                      value={newJob.deadline}
                      onChange={(e) => setNewJob({...newJob, deadline: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Minimal maosh (mln so'm)</Label>
                    <Input
                      type="number"
                      value={newJob.salary.min}
                      onChange={(e) => setNewJob({
                        ...newJob,
                        salary: {...newJob.salary, min: Number(e.target.value)}
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Maksimal maosh (mln so'm)</Label>
                    <Input
                      type="number"
                      value={newJob.salary.max}
                      onChange={(e) => setNewJob({
                        ...newJob,
                        salary: {...newJob.salary, max: Number(e.target.value)}
                      })}
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    checked={newJob.remote}
                    onCheckedChange={(checked) => setNewJob({...newJob, remote: checked})}
                  />
                  <Label>Masofaviy ish imkoniyati</Label>
                </div>

                <div className="flex gap-2">
                  <Button onClick={handleCreateJob} className="bg-green-600 hover:bg-green-700">
                    Yaratish
                  </Button>
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Bekor qilish
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jami vakansiyalar</p>
                <p className="text-2xl font-bold text-blue-600">{jobPostings.length}</p>
              </div>
              <PlusCircle className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Faol vakansiyalar</p>
                <p className="text-2xl font-bold text-green-600">
                  {jobPostings.filter(job => job.status === 'published').length}
                </p>
              </div>
              <Eye className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Jami arizalar</p>
                <p className="text-2xl font-bold text-purple-600">
                  {jobPostings.reduce((sum, job) => sum + (job.applicationsCount || 0), 0)}
                </p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">O'rtacha ko'rishlar</p>
                <p className="text-2xl font-bold text-orange-600">
                  {Math.round(jobPostings.reduce((sum, job) => sum + (job.viewsCount || 0), 0) / jobPostings.length) || 0}
                </p>
              </div>
              <BarChart3 className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="all">Barchasi</TabsTrigger>
          <TabsTrigger value="published">Faol</TabsTrigger>
          <TabsTrigger value="draft">Qoralama</TabsTrigger>
          <TabsTrigger value="closed">Yopilgan</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobPostings.map((job) => (
              <Card key={job._id} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 mt-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                        {job.remote && (
                          <Badge variant="outline" className="text-xs">
                            Masofaviy
                          </Badge>
                        )}
                      </CardDescription>
                    </div>
                    <Badge className={getStatusColor(job.status)}>
                      {getStatusText(job.status)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <DollarSign className="h-4 w-4 text-green-600" />
                      <span>{job.salary.min}-{job.salary.max} {job.salary.currency}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-blue-600" />
                      <span>{job.type}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-purple-600" />
                      <span>{job.applicationsCount} ariza</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4 text-orange-600" />
                      <span>{job.viewsCount} ko'rish</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>Muddati: {new Date(job.deadline).toLocaleDateString('uz-UZ')}</span>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-4 w-4 mr-2" />
                      Ko'rish
                    </Button>
                    <Button size="sm" variant="outline">
                      <Edit className="h-4 w-4 mr-2" />
                      Tahrirlash
                    </Button>
                    <Button size="sm" variant="outline">
                      <Copy className="h-4 w-4 mr-2" />
                      Nusxalash
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => handleDeleteJob(job._id)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      O'chirish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="published">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobPostings.filter(job => job.status === 'published').map((job) => (
              <Card key={job._id} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription>{job.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="draft">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobPostings.filter(job => job.status === 'draft').map((job) => (
              <Card key={job._id} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription>{job.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="closed">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobPostings.filter(job => job.status === 'closed').map((job) => (
              <Card key={job._id} className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
                <CardHeader>
                  <CardTitle>{job.title}</CardTitle>
                  <CardDescription>{job.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}