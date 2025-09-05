import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { SkillRadarChart } from '@/components/SkillRadarChart';
import { getSkills, updateSkillLevel } from '@/api/skills';
import { Skill } from '@/types';
import { 
  Brain, 
  TrendingUp, 
  Target,
  Plus,
  Edit,
  BarChart3
} from 'lucide-react';
import { toast } from 'sonner';

export function Skills() {
  const { t } = useTranslation();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSkill, setEditingSkill] = useState<string | null>(null);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        console.log('Fetching skills...');
        const response = await getSkills();
        setSkills(response.skills);
        console.log('Skills loaded successfully');
      } catch (error) {
        console.error('Error fetching skills:', error);
        toast.error('Failed to load skills');
      } finally {
        setLoading(false);
      }
    };

    fetchSkills();
  }, []);

  const handleSkillUpdate = async (skillId: string, newLevel: number) => {
    try {
      console.log('Updating skill level:', skillId, newLevel);
      await updateSkillLevel(skillId, newLevel);
      setSkills(skills => 
        skills.map(skill => 
          skill._id === skillId ? { ...skill, level: newLevel } : skill
        )
      );
      setEditingSkill(null);
      toast.success('Skill level updated!');
    } catch (error) {
      console.error('Error updating skill:', error);
      toast.error('Failed to update skill');
    }
  };

  const getSkillLevelText = (level: number) => {
    switch (level) {
      case 0: return 'No experience';
      case 1: return 'Beginner';
      case 2: return 'Basic';
      case 3: return 'Intermediate';
      case 4: return 'Advanced';
      case 5: return 'Expert';
      default: return 'Unknown';
    }
  };

  const getSkillLevelColor = (level: number) => {
    if (level === 0) return 'bg-gray-500';
    if (level <= 1) return 'bg-red-500';
    if (level <= 2) return 'bg-orange-500';
    if (level <= 3) return 'bg-yellow-500';
    if (level <= 4) return 'bg-blue-500';
    return 'bg-green-500';
  };

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const averageSkillLevel = skills.length > 0 
    ? skills.reduce((sum, skill) => sum + skill.level, 0) / skills.length 
    : 0;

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
      <div className="bg-gradient-to-r from-green-500/10 to-blue-600/10 rounded-3xl p-6 border border-green-200/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Brain className="h-8 w-8" />
              {t('skills')}
            </h1>
            <p className="text-muted-foreground">
              Track and develop your professional competencies
            </p>
          </div>
          <Button className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700">
            <Plus className="h-4 w-4 mr-2" />
            Add Skill
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Skills</p>
                <p className="text-2xl font-bold">{skills.length}</p>
              </div>
              <Brain className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Level</p>
                <p className="text-2xl font-bold">{averageSkillLevel.toFixed(1)}</p>
              </div>
              <BarChart3 className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Expert Level</p>
                <p className="text-2xl font-bold">{skills.filter(s => s.level === 5).length}</p>
              </div>
              <Target className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Skill Radar Chart */}
        <Card className="lg:col-span-1 border-0 bg-background/60 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Skill Overview
            </CardTitle>
            <CardDescription>
              Visual representation of your skill levels
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SkillRadarChart skills={skills.slice(0, 8)} />
          </CardContent>
        </Card>

        {/* Skills List */}
        <div className="lg:col-span-2 space-y-6">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <Card key={category} className="border-0 bg-background/60 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-lg">{category}</CardTitle>
                <CardDescription>
                  {categorySkills.length} skills in this category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {categorySkills.map((skill) => (
                    <div key={skill._id} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <h4 className="font-medium">{skill.name}</h4>
                          <Badge 
                            variant="secondary" 
                            className={`text-white ${getSkillLevelColor(skill.level)}`}
                          >
                            {getSkillLevelText(skill.level)}
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setEditingSkill(editingSkill === skill._id ? null : skill._id)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      {editingSkill === skill._id ? (
                        <div className="space-y-3 p-4 bg-muted/50 rounded-2xl">
                          <div className="flex items-center gap-4">
                            <span className="text-sm font-medium min-w-0">Level:</span>
                            <Slider
                              value={[skill.level]}
                              onValueChange={(value) => handleSkillUpdate(skill._id, value[0])}
                              max={5}
                              step={1}
                              className="flex-1"
                            />
                            <span className="text-sm font-medium min-w-0">{skill.level}/5</span>
                          </div>
                          <div className="flex gap-2">
                            <Button 
                              size="sm" 
                              onClick={() => setEditingSkill(null)}
                              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                            >
                              Save
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              onClick={() => setEditingSkill(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Progress value={(skill.level / 5) * 100} className="h-2" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}