import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getEvents, rsvpEvent } from '@/api/events';
import { Event } from '@/types';
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  ExternalLink,
  Plus,
  Filter
} from 'lucide-react';
import { toast } from 'sonner';

export function Events() {
  const { t } = useTranslation();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('upcoming');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        console.log('Fetching events...');
        const response = await getEvents();
        setEvents(response.events);
        console.log('Events loaded successfully');
      } catch (error) {
        console.error('Error fetching events:', error);
        toast.error('Failed to load events');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleRSVP = async (eventId: string) => {
    try {
      console.log('RSVP to event:', eventId);
      await rsvpEvent(eventId, true);
      toast.success('Successfully registered for event!');
    } catch (error) {
      console.error('Error RSVP to event:', error);
      toast.error('Failed to register for event');
    }
  };

  const getEventTypeColor = (type: string) => {
    const colors = {
      conference: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      workshop: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      webinar: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
      deadline: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return colors[type as keyof typeof colors] || colors.conference;
  };

  const getEventTypeText = (type: string) => {
    const types = {
      conference: t('conferences'),
      workshop: t('workshops'),
      webinar: t('webinars'),
      deadline: t('deadlines')
    };
    return types[type as keyof typeof types] || type;
  };

  const upcomingEvents = events.filter(event => new Date(event.date) > new Date());
  const pastEvents = events.filter(event => new Date(event.date) <= new Date());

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
      <div className="bg-gradient-to-r from-orange-500/10 to-red-600/10 rounded-3xl p-6 border border-orange-200/20">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Calendar className="h-8 w-8" />
              {t('events')}
            </h1>
            <p className="text-muted-foreground">
              {t('stayUpdated')}
            </p>
          </div>
          <Button className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700">
            <Plus className="h-4 w-4 mr-2" />
            {t('addToCalendar')}
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 bg-gradient-to-br from-blue-500/10 to-blue-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('upcomingEvents')}</p>
                <p className="text-2xl font-bold">{upcomingEvents.length}</p>
              </div>
              <Calendar className="h-6 w-6 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-green-500/10 to-green-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('conferences')}</p>
                <p className="text-2xl font-bold">{events.filter(e => e.type === 'conference').length}</p>
              </div>
              <Users className="h-6 w-6 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-purple-500/10 to-purple-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('workshops')}</p>
                <p className="text-2xl font-bold">{events.filter(e => e.type === 'workshop').length}</p>
              </div>
              <Clock className="h-6 w-6 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 bg-gradient-to-br from-red-500/10 to-red-600/5 backdrop-blur-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{t('deadlines')}</p>
                <p className="text-2xl font-bold">{events.filter(e => e.type === 'deadline').length}</p>
              </div>
              <ExternalLink className="h-6 w-6 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Events Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <div className="flex items-center justify-between">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="upcoming">{t('upcomingEvents')}</TabsTrigger>
            <TabsTrigger value="past">{t('pastEvents')}</TabsTrigger>
            <TabsTrigger value="all">{t('allEvents')}</TabsTrigger>
          </TabsList>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            {t('filter')}
          </Button>
        </div>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingEvents.length === 0 ? (
            <Card className="border-0 bg-background/60 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">{t('noEventsFound')}</h3>
                <p className="text-muted-foreground">
                  {t('checkBackLater')}
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingEvents.map((event) => (
                <Card key={event._id} className="border-0 bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Badge className={`mb-2 ${getEventTypeColor(event.type)}`}>
                          {getEventTypeText(event.type)}
                        </Badge>
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {event.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(event.date).toLocaleDateString('uz-UZ', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                        {event.location === 'Online' && (
                          <Badge variant="secondary" className="text-xs">
                            {t('online')}
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleRSVP(event._id)}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      >
                        <Users className="h-4 w-4 mr-2" />
                        {t('rsvp')}
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        {t('viewDetails')}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastEvents.length === 0 ? (
            <Card className="border-0 bg-background/60 backdrop-blur-sm">
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">O'tgan tadbirlar yo'q</h3>
                <p className="text-muted-foreground">
                  Hali o'tgan tadbirlar mavjud emas
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pastEvents.map((event) => (
                <Card key={event._id} className="border-0 bg-background/60 backdrop-blur-sm opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <Badge className={`mb-2 ${getEventTypeColor(event.type)}`}>
                          {getEventTypeText(event.type)}
                        </Badge>
                        <CardTitle className="text-lg">{event.title}</CardTitle>
                        <CardDescription className="mt-1">
                          {event.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent>
                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(event.date).toLocaleDateString('uz-UZ')}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    <Button variant="outline" className="w-full" disabled>
                      Tadbir tugagan
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="all" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <Card key={event._id} className={`border-0 bg-background/60 backdrop-blur-sm hover:shadow-lg transition-all duration-300 ${
                new Date(event.date) <= new Date() ? 'opacity-75' : ''
              }`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <Badge className={`mb-2 ${getEventTypeColor(event.type)}`}>
                        {getEventTypeText(event.type)}
                      </Badge>
                      <CardTitle className="text-lg">{event.title}</CardTitle>
                      <CardDescription className="mt-1">
                        {event.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(event.date).toLocaleDateString('uz-UZ')}</span>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {new Date(event.date) > new Date() ? (
                      <>
                        <Button
                          onClick={() => handleRSVP(event._id)}
                          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        >
                          <Users className="h-4 w-4 mr-2" />
                          {t('rsvp')}
                        </Button>
                        <Button variant="outline" className="flex-1">
                          <ExternalLink className="h-4 w-4 mr-2" />
                          {t('viewDetails')}
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" className="w-full" disabled>
                        Tadbir tugagan
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}