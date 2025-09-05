import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { SkillRadarChart } from '@/components/SkillRadarChart';
import { ResourceCard } from '@/components/ResourceCard';
import { PlanItemCard } from '@/components/PlanItemCard';
import { getUserProfile } from '@/api/user';
import { getRecommendations } from '@/api/resources';
import { getPlan } from '@/api/plan';
import { getSkills } from '@/api/skills';
import { User, Resource, PlanItem, Skill } from '@/types';
import { 
  Search, 
  TrendingUp, 
  Target, 
  Award, 
  Clock,
  BookOpen,
  Brain,
  Zap
} from 'lucide-react';
import { toast } from 'sonner';

export function Dashboard() {
  const { t } = useTranslation();
  const [user, setUser] = useState<User | null>(null);
  const [recommendations, setRecommendations] = useState<Resource[]>([]);
  const [planItems, setPlanItems] = useState<PlanItem[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        console.log('Fetching dashboard data...');
        const [userResponse, recommendationsResponse, planResponse, skillsResponse] = await Promise.all([
          getUserProfile(),
          getRecommendations(),
          getPlan(),
          getSkills()
        ]);

        setUser(userResponse.user);
        setRecommendations(recommendationsResponse.resources.slice(0, 3));
        setPlanItems(planResponse.plan.slice(0, 2));
        setSkills(skillsResponse.skills);
        console.log('Dashboard data loaded successfully');
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleAddToPlan = (resource: Resource) => {
    console.log('Adding resource to plan:', resource.title);
    toast.success('Resource added to your plan!');
  };

  const completedPlanItems = planItems.filter(item => item.status === 'completed').length;
  const planProgress = planItems.length > 0 ? (completedPlanItems / planItems.length) * 100 : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-3xl p-6 border border-blue-200/20">
        <h1 className="text-3xl font-bold mb-2">
          Assalomu alaykum, {user?.name}! 👋
        </h1>
        <p className="text-muted-foreground">
          Ready to continue your learning journey? Here's what's happening today.
        </p>
      </div>

      {/* Quick Search */}
      <Card className="border-0 bg-background/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            {t('quickSearch')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses, internships, jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 rounded-2xl border-0 bg-muted/50"
            />
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Plan Progress</p>
                <p className="text-2xl font-bold">{Math.round(planProgress)}%</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Skills</p>
                <p className="text-2xl font-bold">{skills.length}</p>
              </div>
              <Brain className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Recommendations</p>
                <p className="text-2xl font-bold">{recommendations.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-orange-500/10 to-orange-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Streak</p>
                <p className="text-2xl font-bold">7 days</p>
              </div>
              <Zap className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Recent Activity */}
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {t('recentActivity')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50">
                  <div className="h-2 w-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Completed React Hooks lesson</span>
                  <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50">
                  <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Started Advanced JavaScript course</span>
                  <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-muted/50">
                  <div className="h-2 w-2 bg-purple-500 rounded-full"></div>
                  <span className="text-sm">Applied for Frontend Internship</span>
                  <span className="text-xs text-muted-foreground ml-auto">3 days ago</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Plan Progress */}
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                {t('planProgress')}
              </CardTitle>
              <CardDescription>
                {completedPlanItems} of {planItems.length} tasks completed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Progress value={planProgress} className="h-3" />
                <div className="space-y-3">
                  {planItems.map((item) => (
                    <PlanItemCard key={item._id} item={item} />
                  ))}
                </div>
                <Button variant="outline" className="w-full rounded-2xl">
                  View Full Plan
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Skill Map */}
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                {t('skillMap')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <SkillRadarChart skills={skills.slice(0, 6)} />
              <Button variant="outline" className="w-full mt-4 rounded-2xl">
                View All Skills
              </Button>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                {t('achievements')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10">
                  <div className="h-8 w-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    🏆
                  </div>
                  <div>
                    <p className="font-medium text-sm">First Course Completed</p>
                    <p className="text-xs text-muted-foreground">Earned 3 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-blue-500/10 to-purple-500/10">
                  <div className="h-8 w-8 bg-blue-500 rounded-full flex items-center justify-center">
                    🔥
                  </div>
                  <div>
                    <p className="font-medium text-sm">7-Day Streak</p>
                    <p className="text-xs text-muted-foreground">Keep it up!</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Recommendations */}
      <Card className="border-0 bg-background/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Personalized Recommendations
          </CardTitle>
          <CardDescription>
            Resources tailored to your skills and goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((resource) => (
              <ResourceCard
                key={resource._id}
                resource={resource}
                onAddToPlan={handleAddToPlan}
              />
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 rounded-2xl">
            View All Recommendations
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}