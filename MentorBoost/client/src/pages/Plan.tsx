import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { PlanItemCard } from '@/components/PlanItemCard';
import { getPlan, updatePlanItem } from '@/api/plan';
import { PlanItem } from '@/types';
import { 
  Target, 
  Calendar, 
  List, 
  Plus,
  Filter,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

export function Plan() {
  const { t } = useTranslation();
  const [planItems, setPlanItems] = useState<PlanItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<'list' | 'timeline'>('list');

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        console.log('Fetching plan data...');
        const response = await getPlan();
        setPlanItems(response.plan);
        console.log('Plan data loaded successfully');
      } catch (error) {
        console.error('Error fetching plan:', error);
        toast.error('Failed to load plan');
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  const handleStatusChange = async (itemId: string, status: string) => {
    try {
      console.log('Updating plan item status:', itemId, status);
      await updatePlanItem(itemId, { status });
      setPlanItems(items => 
        items.map(item => 
          item._id === itemId ? { ...item, status } : item
        )
      );
      toast.success('Plan item updated successfully!');
    } catch (error) {
      console.error('Error updating plan item:', error);
      toast.error('Failed to update plan item');
    }
  };

  const getStatusStats = () => {
    const stats = {
      total: planItems.length,
      completed: planItems.filter(item => item.status === 'completed').length,
      inProgress: planItems.filter(item => item.status === 'in_progress').length,
      notStarted: planItems.filter(item => item.status === 'not_started').length,
      blocked: planItems.filter(item => item.status === 'blocked').length
    };
    return stats;
  };

  const stats = getStatusStats();
  const completionPercentage = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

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
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-600/10 rounded-3xl p-6 border border-blue-200/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Target className="h-8 w-8" />
              {t('myPlan')}
            </h1>
            <p className="text-muted-foreground">
              Track your learning journey and achieve your goals
            </p>
          </div>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Tasks</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <List className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{stats.completed}</p>
              </div>
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">In Progress</p>
                <p className="text-2xl font-bold">{stats.inProgress}</p>
              </div>
              <Clock className="h-6 w-6 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-gray-500/10 to-gray-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Not Started</p>
                <p className="text-2xl font-bold">{stats.notStarted}</p>
              </div>
              <Target className="h-6 w-6 text-gray-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Blocked</p>
                <p className="text-2xl font-bold">{stats.blocked}</p>
              </div>
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Overview */}
      <Card className="border-0 bg-background/60 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Overall Progress</CardTitle>
          <CardDescription>
            {stats.completed} of {stats.total} tasks completed ({Math.round(completionPercentage)}%)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={completionPercentage} className="h-3" />
        </CardContent>
      </Card>

      {/* View Toggle and Filters */}
      <div className="flex items-center justify-between">
        <Tabs value={view} onValueChange={(value) => setView(value as 'list' | 'timeline')}>
          <TabsList className="bg-muted/50">
            <TabsTrigger value="list" className="flex items-center gap-2">
              <List className="h-4 w-4" />
              List View
            </TabsTrigger>
            <TabsTrigger value="timeline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Timeline View
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </div>

      {/* Plan Items */}
      <Tabs value={view}>
        <TabsContent value="list" className="space-y-4">
          {planItems.length === 0 ? (
            <Card className="border-0 bg-background/60 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No tasks in your plan yet</h3>
                <p className="text-muted-foreground mb-4">
                  Start building your learning path by adding tasks and goals
                </p>
                <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Task
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {planItems.map((item) => (
                <PlanItemCard
                  key={item._id}
                  item={item}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card className="border-0 bg-background/60 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Timeline View</h3>
              <p className="text-muted-foreground">
                Timeline view is coming soon! For now, use the list view to manage your tasks.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}