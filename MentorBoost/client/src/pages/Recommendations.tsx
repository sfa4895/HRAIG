import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResourceCard } from '@/components/ResourceCard';
import { getRecommendations } from '@/api/resources';
import { Resource } from '@/types';
import { 
  BookOpen, 
  Search, 
  Filter,
  Briefcase,
  Trophy,
  GraduationCap,
  DollarSign,
  Code
} from 'lucide-react';
import { toast } from 'sonner';

const resourceTypes = [
  { id: 'all', name: 'All', icon: BookOpen },
  { id: 'course', name: 'Courses', icon: GraduationCap },
  { id: 'project', name: 'Projects', icon: Code },
  { id: 'competition', name: 'Competitions', icon: Trophy },
  { id: 'internship', name: 'Internships', icon: Briefcase },
  { id: 'grant', name: 'Grants', icon: DollarSign },
  { id: 'job', name: 'Jobs', icon: Briefcase }
];

export function Recommendations() {
  const { t } = useTranslation();
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeType, setActiveType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        console.log('Fetching recommendations...');
        const response = await getRecommendations(activeType === 'all' ? undefined : activeType);
        setResources(response.resources);
        console.log('Recommendations loaded successfully');
      } catch (error) {
        console.error('Error fetching recommendations:', error);
        toast.error('Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [activeType]);

  const handleAddToPlan = (resource: Resource) => {
    console.log('Adding resource to plan:', resource.title);
    toast.success(`${resource.title} added to your plan!`);
  };

  const filteredResources = resources.filter(resource =>
    resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    resource.provider.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-600/10 rounded-3xl p-6 border border-purple-200/20">
        <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <BookOpen className="h-8 w-8" />
          {t('recommendations')}
        </h1>
        <p className="text-muted-foreground">
          Discover personalized learning opportunities tailored to your skills and goals
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="border-0 bg-background/60 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-2xl border-0 bg-muted/50"
              />
            </div>
            <Button variant="outline" className="flex items-center gap-2 rounded-2xl">
              <Filter className="h-4 w-4" />
              Advanced Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Resource Type Tabs */}
      <Tabs value={activeType} onValueChange={setActiveType}>
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-7 bg-muted/50">
          {resourceTypes.map((type) => (
            <TabsTrigger 
              key={type.id} 
              value={type.id}
              className="flex items-center gap-2 text-xs md:text-sm"
            >
              <type.icon className="h-4 w-4" />
              <span className="hidden md:inline">{type.name}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {resourceTypes.map((type) => (
          <TabsContent key={type.id} value={type.id} className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Resources</p>
                      <p className="text-2xl font-bold">{filteredResources.length}</p>
                    </div>
                    <BookOpen className="h-6 w-6 text-blue-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Free Resources</p>
                      <p className="text-2xl font-bold">
                        {filteredResources.filter(r => r.price === 'Free').length}
                      </p>
                    </div>
                    <DollarSign className="h-6 w-6 text-green-500" />
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">High Match</p>
                      <p className="text-2xl font-bold">
                        {filteredResources.filter(r => (r.matchPercentage || 0) > 80).length}
                      </p>
                    </div>
                    <Trophy className="h-6 w-6 text-purple-500" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Resources Grid */}
            {filteredResources.length === 0 ? (
              <Card className="border-0 bg-background/60 backdrop-blur-sm">
                <CardContent className="p-12 text-center">
                  <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No resources found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your search or filters to find more resources
                  </p>
                  <Button variant="outline">
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((resource) => (
                  <ResourceCard
                    key={resource._id}
                    resource={resource}
                    onAddToPlan={handleAddToPlan}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}