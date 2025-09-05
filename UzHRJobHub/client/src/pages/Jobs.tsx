import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { 
  Search, 
  MapPin, 
  Clock, 
  DollarSign, 
  Building, 
  Heart,
  ExternalLink,
  Filter,
  Star,
  Calendar,
  Users
} from 'lucide-react';
import { getJobRecommendations, searchJobs, applyToJob } from '@/api/jobs';
import { useToast } from '@/hooks/useToast';

export function Jobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    jobType: '',
    remote: false,
    salaryRange: [0, 20],
    experience: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, recsRes] = await Promise.all([
          searchJobs({ query: '', filters: {} }),
          getJobRecommendations()
        ]);
        
        setJobs((jobsRes as any).jobs);
        setRecommendations((recsRes as any).jobs);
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

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await searchJobs({ query: searchQuery, filters });
      setJobs((response as any).jobs);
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

  const handleApply = async (jobId: string) => {
    try {
      await applyToJob({ jobId });
      toast({
        title: "Muvaffaqiyat",
        description: "Ariza muvaffaqiyatli yuborildi!",
      });
    } catch (error: any) {
      toast({
        title: "Xatolik",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const JobCard = ({ job, showMatch = false }: { job: any; showMatch?: boolean }) => (
    <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
              {job.company[0]}
            </div>
            <div>
              <CardTitle className="text-lg group-hover:text-blue-600 transition-colors">
                {job.title}
              </CardTitle>
              <CardDescription className="flex items-center gap-2">
                <Building className="h-4 w-4" />
                {job.company}
              </CardDescription>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {showMatch && job.matchPercentage && (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                <Star className="h-3 w-3 mr-1" />
                {job.matchPercentage}% mos
              </Badge>
            )}
            <Button size="sm" variant="ghost">
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {job.description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {job.skills?.slice(0, 3).map((skill: string, index: number) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {job.skills?.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{job.skills.length - 3} ko'proq
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            <span>{job.location}</span>
            {job.remote && (
              <Badge variant="outline" className="text-xs ml-1">
                Masofaviy
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1">
            <DollarSign className="h-4 w-4" />
            <span>{job.salary}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{job.type}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{new Date(job.postedDate).toLocaleDateString('uz-UZ')}</span>
          </div>
        </div>

        {showMatch && (
          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
            <h5 className="font-medium text-sm mb-2">Nega mos?</h5>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Ko'nikmalar: React, JavaScript - mos</li>
              <li>• Joylashuv: {job.location} - mos</li>
              <li>• Masofaviy ish imkoniyati - mos</li>
            </ul>
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button 
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            onClick={() => handleApply(job._id)}
          >
            Ariza berish
          </Button>
          <Button variant="outline" size="icon">
            <ExternalLink className="h-4 w-4" />
          </Button>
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

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Vakansiyalar</h1>
        <p className="text-blue-100">
          Sizning ko'nikmalaringizga mos keluvchi ishlarni toping
        </p>
      </div>

      <Tabs defaultValue="recommendations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="recommendations">Tavsiyalar</TabsTrigger>
          <TabsTrigger value="search">Qidiruv</TabsTrigger>
        </TabsList>

        {/* Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-6">
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-600" />
                Sizga tavsiya etiladigan vakansiyalar
              </CardTitle>
              <CardDescription>
                Sizning profilingiz asosida tanlangan ishlar
              </CardDescription>
            </CardHeader>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {recommendations.map((job) => (
              <JobCard key={job._id} job={job} showMatch={true} />
            ))}
          </div>
        </TabsContent>

        {/* Search Tab */}
        <TabsContent value="search" className="space-y-6">
          {/* Search and Filters */}
          <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-blue-600" />
                Ish qidirish
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search Bar */}
              <div className="flex gap-2">
                <Input
                  placeholder="Lavozim, kompaniya yoki ko'nikma qidiring..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={handleSearch} className="bg-blue-600 hover:bg-blue-700">
                  <Search className="h-4 w-4 mr-2" />
                  Qidirish
                </Button>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>Joylashuv</Label>
                  <Select value={filters.location} onValueChange={(value) => setFilters({...filters, location: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Shaharni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="toshkent">Toshkent</SelectItem>
                      <SelectItem value="samarqand">Samarqand</SelectItem>
                      <SelectItem value="buxoro">Buxoro</SelectItem>
                      <SelectItem value="andijon">Andijon</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Ish turi</Label>
                  <Select value={filters.jobType} onValueChange={(value) => setFilters({...filters, jobType: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Ish turini tanlang" />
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
                  <Select value={filters.experience} onValueChange={(value) => setFilters({...filters, experience: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tajriba darajasi" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="junior">Junior (0-2 yil)</SelectItem>
                      <SelectItem value="middle">Middle (2-5 yil)</SelectItem>
                      <SelectItem value="senior">Senior (5+ yil)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Masofaviy ish</Label>
                    <Switch
                      checked={filters.remote}
                      onCheckedChange={(checked) => setFilters({...filters, remote: checked})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Maosh oralig'i (mln so'm)</Label>
                <Slider
                  value={filters.salaryRange}
                  onValueChange={(value) => setFilters({...filters, salaryRange: value})}
                  max={30}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{filters.salaryRange[0]} mln</span>
                  <span>{filters.salaryRange[1]} mln</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Search Results */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">
              Qidiruv natijalari ({jobs.length})
            </h3>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Moslik bo'yicha</SelectItem>
                <SelectItem value="date">Sana bo'yicha</SelectItem>
                <SelectItem value="salary">Maosh bo'yicha</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>

          {jobs.length === 0 && (
            <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
              <CardContent className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Hech narsa topilmadi</h3>
                <p className="text-muted-foreground">
                  Qidiruv shartlarini o'zgartirib ko'ring
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}