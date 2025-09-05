import React, { useState, useEffect } from 'react';
import { Search, Plus, Users, BookOpen, Megaphone, Hash } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { ChatRoom } from '../../types/chat';
import { getChatRooms } from '../../api/chat';
import { useToast } from '../../hooks/useToast';
import { cn } from '../../lib/utils';

interface ChatSidebarProps {
  selectedRoom: ChatRoom | null;
  onRoomSelect: (room: ChatRoom) => void;
  onCreateRoom: () => void;
  currentUserRole: 'o\'qituvchi' | 'talaba';
}

export function ChatSidebar({ selectedRoom, onRoomSelect, onCreateRoom, currentUserRole }: ChatSidebarProps) {
  const [rooms, setRooms] = useState<ChatRoom[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadChatRooms();
  }, []);

  const loadChatRooms = async () => {
    try {
      setLoading(true);
      const response = await getChatRooms();
      setRooms(response.rooms);
    } catch (error) {
      console.error('Error loading chat rooms:', error);
      toast({
        title: 'Xatolik',
        description: 'Chat xonalarini yuklashda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredRooms = rooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    room.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedRooms = {
    guruh: filteredRooms.filter(room => room.type === 'guruh'),
    fan: filteredRooms.filter(room => room.type === 'fan'),
    elon: filteredRooms.filter(room => room.type === 'e\'lon'),
  };

  const getRoomIcon = (type: string) => {
    switch (type) {
      case 'guruh':
        return <Users className="h-4 w-4" />;
      case 'fan':
        return <BookOpen className="h-4 w-4" />;
      case 'e\'lon':
        return <Megaphone className="h-4 w-4" />;
      default:
        return <Hash className="h-4 w-4" />;
    }
  };

  const formatLastMessageTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Hozir';
    if (minutes < 60) return `${minutes} daqiqa oldin`;
    if (hours < 24) return `${hours} soat oldin`;
    if (days < 7) return `${days} kun oldin`;
    return date.toLocaleDateString('uz-UZ');
  };

  const RoomList = ({ title, rooms, icon }: { title: string; rooms: ChatRoom[]; icon: React.ReactNode }) => (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-3 px-3">
        {icon}
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">{title}</h3>
        <Badge variant="secondary" className="text-xs">{rooms.length}</Badge>
      </div>
      <div className="space-y-1">
        {rooms.map((room) => (
          <div
            key={room._id}
            onClick={() => onRoomSelect(room)}
            className={cn(
              "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-accent/50 group",
              selectedRoom?._id === room._id && "bg-primary/10 border border-primary/20"
            )}
          >
            <div className="flex-shrink-0">
              {getRoomIcon(room.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-medium text-sm truncate">{room.name}</h4>
                {room.lastMessage && (
                  <span className="text-xs text-muted-foreground">
                    {formatLastMessageTime(room.lastMessage.timestamp)}
                  </span>
                )}
              </div>
              {room.lastMessage && (
                <p className="text-xs text-muted-foreground truncate">
                  <span className="font-medium">{room.lastMessage.sender.name}:</span> {room.lastMessage.content}
                </p>
              )}
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-muted-foreground">{room.participantCount} a'zo</span>
                {room.lastMessage?.status === 'yuborildi' && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
                {room.lastMessage?.status === 'yetkazildi' && (
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
            Farachat
          </h2>
          {currentUserRole === 'o\'qituvchi' && (
            <Button
              onClick={onCreateRoom}
              size="sm"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
            >
              <Plus className="h-4 w-4" />
            </Button>
          )}
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Xonalarni qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/50 backdrop-blur-sm"
          />
        </div>
      </div>

      {/* Room Lists */}
      <ScrollArea className="flex-1 p-4">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <>
            <RoomList
              title="Guruh xonalari"
              rooms={groupedRooms.guruh}
              icon={<Users className="h-4 w-4 text-blue-500" />}
            />
            <RoomList
              title="Fanlar"
              rooms={groupedRooms.fan}
              icon={<BookOpen className="h-4 w-4 text-green-500" />}
            />
            <RoomList
              title="E'lonlar"
              rooms={groupedRooms.elon}
              icon={<Megaphone className="h-4 w-4 text-orange-500" />}
            />
          </>
        )}
      </ScrollArea>
    </div>
  );
}