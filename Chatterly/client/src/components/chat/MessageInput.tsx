import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile, Paperclip } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { sendMessage } from '../../api/chat';
import { useToast } from '../../hooks/useToast';
import { ChatRoom } from '../../types/chat';

interface MessageInputProps {
  room: ChatRoom;
  onMessageSent: () => void;
  disabled?: boolean;
}

export function MessageInput({ room, onMessageSent, disabled = false }: MessageInputProps) {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  const emojis = ['😊', '😂', '❤️', '👍', '👏', '🔥', '💯', '🎉', '📚', '✅', '❌', '❓', '💡', '⭐'];

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSendMessage = async () => {
    if (!message.trim() || sending || disabled) return;

    try {
      setSending(true);
      await sendMessage(room._id, message.trim());
      setMessage('');
      onMessageSent();
      console.log('Message sent successfully');
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Xatolik',
        description: 'Xabarni yuborishda xatolik yuz berdi',
        variant: 'destructive',
      });
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEmojiSelect = (emoji: string) => {
    setMessage(prev => prev + emoji);
    textareaRef.current?.focus();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
    
    // Typing indicator logic
    if (!isTyping) {
      setIsTyping(true);
      // In real implementation, emit typing event to socket
      console.log('User started typing');
    }
    
    // Clear typing indicator after 2 seconds of no typing
    setTimeout(() => {
      setIsTyping(false);
      console.log('User stopped typing');
    }, 2000);
  };

  const isAnnouncementChannel = room.type === 'e\'lon';
  const placeholder = isAnnouncementChannel 
    ? 'Faqat o\'qituvchilar e\'lon yoza oladi...'
    : 'Xabar yozing...';

  return (
    <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="flex items-end gap-3">
        {/* Emoji Picker */}
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              disabled={disabled}
              className="flex-shrink-0 hover:bg-accent"
            >
              <Smile className="h-5 w-5" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-2" align="start">
            <div className="grid grid-cols-7 gap-2">
              {emojis.map((emoji, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleEmojiSelect(emoji)}
                  className="h-8 w-8 p-0 hover:bg-accent"
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </PopoverContent>
        </Popover>

        {/* Message Input */}
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder={placeholder}
            disabled={disabled || sending}
            className="min-h-[44px] max-h-32 resize-none pr-12 bg-background/50 backdrop-blur-sm border-border focus:border-primary/50 transition-colors"
            rows={1}
          />
          
          {/* Character count */}
          {message.length > 0 && (
            <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
              {message.length}/1000
            </div>
          )}
        </div>

        {/* Attachment Button */}
        <Button
          variant="ghost"
          size="sm"
          disabled={disabled}
          className="flex-shrink-0 hover:bg-accent"
        >
          <Paperclip className="h-5 w-5" />
        </Button>

        {/* Send Button */}
        <Button
          onClick={handleSendMessage}
          disabled={!message.trim() || sending || disabled}
          size="sm"
          className="flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
        >
          {sending ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <Send className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Typing indicator */}
      {isTyping && (
        <div className="mt-2 text-xs text-muted-foreground">
          Siz yozmoqdasiz...
        </div>
      )}
    </div>
  );
}