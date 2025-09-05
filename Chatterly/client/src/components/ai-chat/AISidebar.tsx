import React, { useState, useEffect } from 'react';
import { Plus, MessageSquare, Search, Bot, Trash2, Brain, Microscope, BookOpen, Lightbulb } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { AIConversation } from '../../types/ai-chat';
import { getConversations, createConversation } from '../../api/ai-chat';
import { useToast } from '../../hooks/useToast';
import { cn } from '../../lib/utils';

interface AISidebarProps {
  selectedConversation: AIConversation | null;
  onConversationSelect: (conversation: AIConversation) => void;
  onNewConversation: () => void;
}

export function AISidebar({ selectedConversation, onConversationSelect, onNewConversation }: AISidebarProps) {
  const [conversations, setConversations] = useState<AIConversation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      setLoading(true);
      const response = await getConversations();
      setConversations(response.conversations);
    } catch (error) {
      console.error('Error loading conversations:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось загрузить консультации',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNewConversation = async () => {
    try {
      const response = await createConversation();
      setConversations(prev => [response.conversation, ...prev]);
      onConversationSelect(response.conversation);
      onNewConversation();
    } catch (error) {
      console.error('Error creating conversation:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось создать новую консультацию',
        variant: 'destructive',
      });
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / 86400000);

    if (days === 0) return 'Сегодня';
    if (days === 1) return 'Вчера';
    if (days < 7) return `${days} дн. назад`;
    return date.toLocaleDateString('ru-RU');
  };

  const quickActions = [
    { icon: Lightbulb, label: 'Генерация идей', color: 'from-yellow-500 to-orange-500' },
    { icon: BookOpen, label: 'Анализ литературы', color: 'from-green-500 to-teal-500' },
    { icon: Microscope, label: 'Методология', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <div className="w-80 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 via-purple-600 to-teal-600 flex items-center justify-center">
              <Brain className="h-4 w-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                ИИ-Руководитель
              </h2>
              <p className="text-xs text-muted-foreground">Научный консультант</p>
            </div>
          </div>
          <Button
            onClick={handleNewConversation}
            size="sm"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Button
                key={index}
                variant="outline"
                size="sm"
                className="flex flex-col gap-1 h-auto py-2 hover:bg-accent"
              >
                <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${action.color} flex items-center justify-center`}>
                  <Icon className="h-3 w-3 text-white" />
                </div>
                <span className="text-xs">{action.label}</span>
              </Button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Поиск консультаций..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-background/50 backdrop-blur-sm"
          />
        </div>
      </div>

      {/* Conversations List */}
      <ScrollArea className="flex-1 p-4">
        {loading ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : (
          <div className="space-y-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation._id}
                onClick={() => onConversationSelect(conversation)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-accent/50 group",
                  selectedConversation?._id === conversation._id && "bg-primary/10 border border-primary/20"
                )}
              >
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
                    <MessageSquare className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm truncate">{conversation.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(conversation.updatedAt)}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Handle delete conversation
                  }}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
            {filteredConversations.length === 0 && !loading && (
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 flex items-center justify-center">
                  <Brain className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-medium mb-2">Начните консультацию</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {searchQuery ? 'Консультации не найдены' : 'Задайте первый вопрос вашему цифровому научному руководителю'}
                </p>
                {!searchQuery && (
                  <Button
                    onClick={handleNewConversation}
                    size="sm"
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Новая консультация
                  </Button>
                )}
              </div>
            )}
          </div>
        )}
      </ScrollArea>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Bot className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium">ИИ-Статистика</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            <div>
              <div className="font-medium text-blue-600">47</div>
              <div>Консультаций</div>
            </div>
            <div>
              <div className="font-medium text-purple-600">156</div>
              <div>Идей сгенерировано</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}