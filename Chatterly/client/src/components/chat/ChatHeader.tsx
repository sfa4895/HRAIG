import React, { useState, useEffect } from 'react';
import { Users, Settings, Phone, Video, MoreVertical, UserPlus, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '../ui/dropdown-menu';
import { ChatRoom, User } from '../../types/chat';
import { getRoomUsers, leaveChatRoom } from '../../api/chat';
import { useToast } from '../../hooks/useToast';

interface ChatHeaderProps {
  room: ChatRoom;
  currentUserRole: 'o\'qituvchi' | 'talaba';
  onLeaveRoom: () => void;
  onShowUsers: () => void;
}

export function ChatHeader({ room, currentUserRole, onLeaveRoom, onShowUsers }: ChatHeaderProps) {
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadOnlineUsers();
  }, [room._id]);

  const loadOnlineUsers = async () => {
    try {
      const response = await getRoomUsers(room._id);
      setOnlineUsers(response.users.filter(user => user.isOnline));
    } catch (error) {
      console.error('Error loading online users:', error);
    }
  };

  const handleLeaveRoom = async () => {
    try {
      setLoading(true);
      await leaveChatRoom(room._id);
      toast({
        title: 'Muvaffaqiyat',
        description: 'Xonadan muvaffaqiyatli chiqdingiz',
      });
      onLeaveRoom();
    } catch (error) {
      console.error('Error leaving room:', error);
      toast({
        title: 'Xatolik',
        description: 'Xonadan chiqishda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const getRoomTypeLabel = (type: string) => {
    switch (type) {
      case 'guruh':
        return 'Guruh';
      case 'fan':
        return 'Fan';
      case 'e\'lon':
        return 'E\'lonlar';
      default:
        return 'Chat';
    }
  };

  const getRoomTypeColor = (type: string) => {
    switch (type) {
      case 'guruh':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'fan':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'e\'lon':
        return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <div className="flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
              {room.name.charAt(0).toUpperCase()}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-semibold text-lg">{room.name}</h2>
              <Badge className={getRoomTypeColor(room.type)}>
                {getRoomTypeLabel(room.type)}
              </Badge>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{room.participantCount} a'zo</span>
              {onlineUsers.length > 0 && (
                <>
                  <span>•</span>
                  <span className="text-green-600">{onlineUsers.length} onlayn</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {/* Online Users Avatars */}
        <div className="flex -space-x-2 mr-2">
          {onlineUsers.slice(0, 3).map((user) => (
            <Avatar key={user._id} className="w-8 h-8 border-2 border-background">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-xs bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                {user.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          ))}
          {onlineUsers.length > 3 && (
            <div className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-xs font-medium">
              +{onlineUsers.length - 3}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onShowUsers}
          className="hover:bg-accent"
        >
          <Users className="h-4 w-4" />
        </Button>

        {room.type !== 'e\'lon' && (
          <>
            <Button variant="ghost" size="sm" className="hover:bg-accent">
              <Phone className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="hover:bg-accent">
              <Video className="h-4 w-4" />
            </Button>
          </>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="hover:bg-accent">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem onClick={onShowUsers}>
              <Users className="h-4 w-4 mr-2" />
              A'zolarni ko'rish
            </DropdownMenuItem>
            {currentUserRole === 'o\'qituvchi' && (
              <DropdownMenuItem>
                <UserPlus className="h-4 w-4 mr-2" />
                A'zo qo'shish
              </DropdownMenuItem>
            )}
            <DropdownMenuItem>
              <Settings className="h-4 w-4 mr-2" />
              Sozlamalar
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLeaveRoom}
              disabled={loading}
              className="text-red-600 focus:text-red-600"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Xonadan chiqish
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}