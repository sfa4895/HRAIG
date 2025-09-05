import React from 'react';
import { Check, CheckCheck, Clock } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Message } from '../../types/chat';
import { cn } from '../../lib/utils';

interface MessageBubbleProps {
  message: Message;
  isCurrentUser: boolean;
  showAvatar: boolean;
  showTimestamp: boolean;
}

export function MessageBubble({ message, isCurrentUser, showAvatar, showTimestamp }: MessageBubbleProps) {
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('uz-UZ', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusIcon = () => {
    switch (message.status) {
      case 'yuborildi':
        return <Clock className="h-3 w-3 text-muted-foreground" />;
      case 'yetkazildi':
        return <Check className="h-3 w-3 text-muted-foreground" />;
      case 'o\'qildi':
        return <CheckCheck className="h-3 w-3 text-blue-500" />;
      default:
        return null;
    }
  };

  const getRoleBadgeColor = (role: string) => {
    return role === 'o\'qituvchi' 
      ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
      : 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
  };

  return (
    <div className={cn(
      "flex gap-3 group",
      isCurrentUser ? "flex-row-reverse" : "flex-row"
    )}>
      {/* Avatar */}
      {showAvatar && !isCurrentUser && (
        <Avatar className="w-8 h-8 flex-shrink-0">
          <AvatarImage src={message.sender.avatar} />
          <AvatarFallback className="text-xs bg-gradient-to-br from-blue-400 to-purple-500 text-white">
            {message.sender.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      )}
      {showAvatar && isCurrentUser && (
        <div className="w-8 h-8 flex-shrink-0" />
      )}

      <div className={cn(
        "flex flex-col max-w-[70%]",
        isCurrentUser ? "items-end" : "items-start"
      )}>
        {/* Sender info */}
        {showAvatar && !isCurrentUser && (
          <div className="flex items-center gap-2 mb-1">
            <span className="text-sm font-medium">{message.sender.name}</span>
            <Badge className={getRoleBadgeColor(message.sender.role)}>
              {message.sender.role === 'o\'qituvchi' ? 'O\'qituvchi' : 'Talaba'}
            </Badge>
          </div>
        )}

        {/* Message bubble */}
        <div className={cn(
          "relative px-4 py-2 rounded-2xl shadow-sm transition-all duration-200 hover:shadow-md",
          isCurrentUser 
            ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white" 
            : "bg-card border border-border"
        )}>
          <p className="text-sm whitespace-pre-wrap break-words">
            {message.content}
          </p>
          
          {/* Message tail */}
          <div className={cn(
            "absolute top-2 w-3 h-3 transform rotate-45",
            isCurrentUser 
              ? "-right-1 bg-gradient-to-r from-blue-500 to-purple-600" 
              : "-left-1 bg-card border-l border-b border-border"
          )} />
        </div>

        {/* Timestamp and status */}
        {showTimestamp && (
          <div className={cn(
            "flex items-center gap-1 mt-1 text-xs text-muted-foreground",
            isCurrentUser ? "flex-row-reverse" : "flex-row"
          )}>
            <span>{formatTime(message.timestamp)}</span>
            {isCurrentUser && getStatusIcon()}
          </div>
        )}
      </div>

      {/* Spacer for alignment */}
      {!showAvatar && (
        <div className="w-8 h-8 flex-shrink-0" />
      )}
    </div>
  );
}