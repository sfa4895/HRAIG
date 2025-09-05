import { Resource } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Clock, MapPin, Calendar, Plus, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ResourceCardProps {
  resource: Resource;
  onAddToPlan?: (resource: Resource) => void;
}

export function ResourceCard({ resource, onAddToPlan }: ResourceCardProps) {
  const getTypeColor = (type: string) => {
    const colors = {
      course: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      project: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      competition: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      internship: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
      grant: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      job: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return colors[type as keyof typeof colors] || colors.course;
  };

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-0 bg-background/60 backdrop-blur-sm hover:bg-background/80">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge className={cn("text-xs", getTypeColor(resource.type))}>
                {resource.type}
              </Badge>
              {resource.matchPercentage && (
                <Badge variant="secondary" className="text-xs">
                  {resource.matchPercentage}% match
                </Badge>
              )}
            </div>
            <CardTitle className="text-lg leading-tight">{resource.title}</CardTitle>
            <CardDescription className="text-sm mt-1">{resource.provider}</CardDescription>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {resource.description}
        </p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{resource.duration}</span>
            <span className="mx-2">•</span>
            <span className={cn(
              "px-2 py-1 rounded-full",
              resource.price === 'Free' 
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
            )}>
              {resource.price}
            </span>
          </div>
          
          {resource.location && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              <span>{resource.location}</span>
            </div>
          )}
          
          {resource.deadline && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>Deadline: {new Date(resource.deadline).toLocaleDateString()}</span>
            </div>
          )}
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {resource.skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {resource.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{resource.skills.length - 3} more
            </Badge>
          )}
        </div>
        
        <div className="flex gap-2">
          {onAddToPlan && (
            <Button 
              size="sm" 
              onClick={() => onAddToPlan(resource)}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              <Plus className="h-3 w-3 mr-1" />
              Add to Plan
            </Button>
          )}
          <Button size="sm" variant="outline" className="flex-1">
            <ExternalLink className="h-3 w-3 mr-1" />
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}