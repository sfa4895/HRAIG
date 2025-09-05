import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { ScrollArea } from '../ui/scroll-area';
import { Input } from '../ui/input';
import { Search, Crown, User } from 'lucide-react';
import { getRoomUsers } from '../../api/chat';
import { User as UserType } from '../../types/chat';
import { useToast } from '../../hooks/useToast';

interface UserListModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomId: string;
  roomName: string;
}

export function UserListModal({ open, onOpenChange, roomId, roomName }: UserListModalProps) {
  const [users, setUsers] = useState<UserType[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (open && roomId) {
      loadUsers();
    }
  }, [open, roomId]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await getRoomUsers(roomId);
      setUsers(response.users);
      console.log(`Loaded ${response.users.length} users for room ${roomId}`);
    } catch (error) {
      console.error('Error loading users:', error);
      toast({
        title: 'Xatolik',
        description: 'Foydalanuvchilarni yuklashda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.faculty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const onlineUsers = filteredUsers.filter(user => user.isOnline);
  const offlineUsers = filteredUsers.filter(user => !user.isOnline);

  const formatLastSeen = (date?: Date) => {
    if (!date) return 'Noma\'lum';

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

  const UserItem = ({ user }: { user: UserType }) => (
    <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors">
      <div className="relative">
        <Avatar className="w-10 h-10">
          <AvatarImage src={user.avatar} />
          <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        {user.isOnline && (
          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background"></div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium text-sm truncate">{user.name}</h4>
          {user.role === 'o\'qituvchi' && (
            <Crown className="h-3 w-3 text-yellow-500" />
          )}
          <Badge className={
            user.role === 'o\'qituvchi'
              ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
              : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
          }>
            {user.role === 'o\'qituvchi' ? 'O\'qituvchi' : 'Talaba'}
          </Badge>
        </div>

        <div className="text-xs text-muted-foreground">
          <p className="truncate">{user.faculty}</p>
          {user.course && <p>Kurs: {user.course}</p>}
          {!user.isOnline && (
            <p>Oxirgi faollik: {formatLastSeen(user.lastSeen)}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 text-xs">
        {user.isOnline ? (
          <span className="text-green-600 font-medium">Onlayn</span>
        ) : (
          <span className="text-muted-foreground">Oflayn</span>
        )}
      </div>
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg bg-background/95 backdrop-blur-sm border border-border/50 max-h-[80vh]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {roomName} - A'zolar
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Foydalanuvchilarni qidirish..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-background/50"
            />
          </div>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>{onlineUsers.length} onlayn</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span>{offlineUsers.length} oflayn</span>
            </div>
            <div className="flex items-center gap-1">
              <User className="h-3 w-3" />
              <span>Jami: {users.length}</span>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <ScrollArea className="h-96">
              <div className="space-y-2">
                {/* Online Users */}
                {onlineUsers.length > 0 && (
                  <div>
                    <h3 className="text-sm font-medium text-green-600 mb-2 px-2">
                      Onlayn ({onlineUsers.length})
                    </h3>
                    {onlineUsers.map((user) => (
                      <UserItem key={user._id} user={user} />
                    ))}
                  </div>
                )}

                {/* Offline Users */}
                {offlineUsers.length > 0 && (
                  <div className={onlineUsers.length > 0 ? 'mt-4' : ''}>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2 px-2">
                      Oflayn ({offlineUsers.length})
                    </h3>
                    {offlineUsers.map((user) => (
                      <UserItem key={user._id} user={user} />
                    ))}
                  </div>
                )}

                {filteredUsers.length === 0 && !loading && (
                  <div className="text-center py-8">
                    <User className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-muted-foreground">
                      {searchQuery ? 'Hech kim topilmadi' : 'A\'zolar yo\'q'}
                    </p>
                  </div>
                )}
              </div>
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}