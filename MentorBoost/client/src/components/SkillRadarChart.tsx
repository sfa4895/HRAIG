import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Skill } from '@/types';

interface SkillRadarChartProps {
  skills: Skill[];
}

export function SkillRadarChart({ skills }: SkillRadarChartProps) {
  const data = skills.map(skill => ({
    skill: skill.name,
    level: skill.level,
    fullMark: 5
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid className="stroke-muted-foreground/20" />
        <PolarAngleAxis 
          dataKey="skill" 
          className="text-xs fill-muted-foreground"
        />
        <PolarRadiusAxis 
          angle={90} 
          domain={[0, 5]} 
          className="text-xs fill-muted-foreground"
        />
        <Radar
          name="Skills"
          dataKey="level"
          stroke="hsl(var(--primary))"
          fill="hsl(var(--primary))"
          fillOpacity={0.2}
          strokeWidth={2}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}