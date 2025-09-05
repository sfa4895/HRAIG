import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  MapPin,
  Star,
  Heart,
  MessageCircle,
  Eye,
  Filter,
  Users,
  Award,
  Calendar,
  Phone,
  Mail,
  Download
} from 'lucide-react';
import { searchCandidates, shortlistCandidate } from '@/api/candidates';
import { useToast } from '@/hooks/useToast';

export function CandidateSearch() {
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    location: '',
    experience: '',
    skills: '',
    availability: '',
    salaryRange: [0, 20],
    workType: ''
  });
  const { toast } = useToast();

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const response = await searchCandidates({ query: '', filters: {} });
        setCandidates((response as any).candidates);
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

    fetchCandidates();
  }, [toast]);

  const handleSearch = async () => {
    setLoading(true);
    try {
      const response = await searchCandidates({ query: searchQuery, filters });
      setCandidates((response as any).candidates);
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

  const handleShortlist = async (candidateId: string) => {
    try {
      await shortlistCandidate(candidateId);
      toast({
        title: "Muvaffaqiyat",
        description: "Nomzod qisqa ro'yxatga qo'shildi!",
      });
    } catch (error: any) {
      toast({
        title: "Xatolik",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const CandidateCard = ({ candidate }: { candidate: any }) => (
    <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg hover:shadow-xl transition-all duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold">
              {candidate.avatar ? (
                <img src={candidate.avatar} alt={candidate.firstName} className="w-full h-full object-cover" />
              ) : (
                `${candidate.firstName[0]}${candidate.lastName[0]}`
              )}
            </div>
            <div>
              <CardTitle className="text-lg">
                {candidate.firstName} {candidate.lastName}
              </CardTitle>
              <CardDescription>{candidate.title}</CardDescription>
              <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                {candidate.location}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {candidate.matchScore && (
              <Badge className="bg-green-100 text-green-800">
                <Star className="h-3 w-3 mr-1" />
                {candidate.matchScore}% mos
              </Badge>
            )}
            <Button size="sm" variant="ghost" onClick={() => handleShortlist(candidate._id)}>
              <Heart className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-2">
          {candidate.bio}
        </p>

        <div className="flex flex-wrap gap-1">
          {candidate.skills?.slice(0, 4).map((skill: any, index: number) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {skill.name}
            </Badge>
          ))}
          {candidate.skills?.length > 4 && (
            <Badge variant="outline" className="text-xs">
              +{candidate.skills.length - 4} ko'proq
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Award className="h-4 w-4" />
            <span>{candidate.experience?.[0]?.duration || 'Tajriba yo\'q'}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <span>{candidate.availability}</span>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-green-600">
            {candidate.expectedSalary?.min}-{candidate.expectedSalary?.max} {candidate.expectedSalary?.currency}
          </span>
          <span className="text-muted-foreground">
            {new Date(candidate.lastActive).toLocaleDateString('uz-UZ')}
          </span>
        </div>

        <div className="flex gap-2">
          <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
            <Eye className="h-4 w-4 mr-2" />
            Profil ko'rish
          </Button>
          <Button size="sm" variant="outline">
            <MessageCircle className="h-4 w-4 mr-2" />
            Xabar
          </Button>
          <Button size="sm" variant="outline">
            <Download className="h-4 w-4 mr-2" />
            CV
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
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white shadow-lg">
        <h1 className="text-2xl font-bold mb-2">Nomzod qidiruvi</h1>
        <p className="text-purple-100">
          Sizning vakansiyalaringizga mos nomzodlarni toping
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/60 backdrop-blur-sm border-white/20 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5 text-purple-600" />
            Nomzod qidirish
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Bar */}
          <div className="flex gap-2">
            <Input
              placeholder="Ko'nikma, lavozim yoki nomzod ismini qidiring..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1"
            />
            <Button onClick={handleSearch} className="bg-purple-600 hover:bg-purple-700">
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
              <Label>Mavjudlik</Label>
              <Select value={filters.availability} onValueChange={(value) => setFilters({...filters, availability: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Mavjudlik" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="immediate">Darhol</SelectItem>
                  <SelectItem value="two-weeks">2 hafta</SelectItem>
                  <SelectItem value="one-month">1 oy</SelectItem>
                  <SelectItem value="negotiable">Kelishiladi</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Ish turi</Label>
              <Select value={filters.workType} onValueChange={(value) => setFilters({...filters, workType: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="Ish turi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">To'liq vaqt</SelectItem>
                  <SelectItem value="part-time">Yarim vaqt</SelectItem>
                  <SelectItem value="contract">Shartnoma</SelectItem>
                  <SelectItem value="remote">Masofaviy</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Kutilayotgan maosh (mln so'm)</Label>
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

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4 bg-white/60 backdrop-blur-sm">
          <TabsTrigger value="all">Barchasi</TabsTrigger>
          <TabsTrigger value="shortlisted">Qisqa ro'yxat</TabsTrigger>
          <TabsTrigger value="contacted">Bog'lanilgan</TabsTrigger>
          <TabsTrigger value="interviewed">Intervyu</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">
              Qidiruv natijalari ({candidates.length})
            </h3>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Moslik bo'yicha</SelectItem>
                <SelectItem value="experience">Tajriba bo'yicha</SelectItem>
                <SelectItem value="salary">Maosh bo'yicha</SelectItem>
                <SelectItem value="activity">Faollik bo'yicha</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {candidates.map((candidate) => (
              <CandidateCard key={candidate._id} candidate={candidate} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="shortlisted">
          <div className="text-center py-12">
            <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Qisqa ro'yxat bo'sh</h3>
            <p className="text-muted-foreground">
              Nomzodlarni qisqa ro'yxatga qo'shish uchun yurak belgisini bosing
            </p>
          </div>
        </TabsContent>

        <TabsContent value="contacted">
          <div className="text-center py-12">
            <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Bog'lanilgan nomzodlar yo'q</h3>
            <p className="text-muted-foreground">
              Nomzodlar bilan bog'langaningizdan keyin ular bu yerda ko'rinadi
            </p>
          </div>
        </TabsContent>

        <TabsContent value="interviewed">
          <div className="text-center py-12">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Intervyu o'tkazilgan nomzodlar yo'q</h3>
            <p className="text-muted-foreground">
              Intervyu o'tkazganingizdan keyin nomzodlar bu yerda ko'rinadi
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}