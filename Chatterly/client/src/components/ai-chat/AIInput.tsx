import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Square, FileText, Lightbulb, BookOpen, Microscope } from 'lucide-react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { sendAIMessage } from '../../api/ai-chat';
import { useToast } from '../../hooks/useToast';
import { cn } from '../../lib/utils';

interface AIInputProps {
  conversationId: string | null;
  onMessageSent: (message: any, conversationId: string) => void;
  disabled?: boolean;
}

export function AIInput({ conversationId, onMessageSent, disabled = false }: AIInputProps) {
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSendMessage = async () => {
    if (!message.trim() || sending || disabled) return;

    const userMessage = message.trim();
    setMessage('');
    setSending(true);

    try {
      const response = await sendAIMessage(userMessage, conversationId || undefined);
      onMessageSent(response.message, response.conversationId);
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: 'Ошибка',
        description: 'Не удалось отправить сообщение',
        variant: 'destructive',
      });
      setMessage(userMessage); // Restore message on error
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

  const handleVoiceRecord = () => {
    if (isRecording) {
      setIsRecording(false);
      toast({
        title: 'Голосовой ввод',
        description: 'Функция голосового ввода находится в разработке',
      });
    } else {
      setIsRecording(true);
      toast({
        title: 'Голосовой ввод',
        description: 'Функция голосового ввода находится в разработке',
      });
    }
  };

  const suggestedQuestions = [
    {
      icon: Lightbulb,
      text: "Помогите сгенерировать идеи для исследования",
      category: "Идеи"
    },
    {
      icon: BookOpen,
      text: "Найдите релевантные публикации по моей теме",
      category: "Литература"
    },
    {
      icon: Microscope,
      text: "Посоветуйте методологию для моего исследования",
      category: "Методы"
    },
    {
      icon: FileText,
      text: "Проанализируйте структуру моей статьи",
      category: "Анализ"
    }
  ];

  return (
    <div className="p-4 border-t border-border bg-card/50 backdrop-blur-sm">
      {/* Suggested Questions */}
      {!conversationId && (
        <div className="mb-4">
          <p className="text-sm text-muted-foreground mb-3 flex items-center gap-2">
            <Lightbulb className="h-4 w-4" />
            Чем может помочь ваш цифровой научный руководитель:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {suggestedQuestions.map((question, index) => {
              const Icon = question.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => setMessage(question.text)}
                  className="text-left justify-start h-auto p-3 hover:bg-accent"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-4 w-4 text-white" />
                    </div>
                    <div className="text-left">
                      <div className="text-xs font-medium text-muted-foreground mb-1">{question.category}</div>
                      <div className="text-sm">{question.text}</div>
                    </div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      <div className="flex items-end gap-3">
        {/* Voice Record Button */}
        <Button
          variant="ghost"
          size="sm"
          disabled={disabled}
          onClick={handleVoiceRecord}
          className={cn(
            "flex-shrink-0 hover:bg-accent",
            isRecording && "bg-red-100 text-red-600 hover:bg-red-200"
          )}
        >
          {isRecording ? <Square className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
        </Button>

        {/* Message Input */}
        <div className="flex-1 relative">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Задайте вопрос вашему цифровому научному руководителю..."
            disabled={disabled || sending}
            className="min-h-[44px] max-h-32 resize-none pr-12 bg-background/50 backdrop-blur-sm border-border focus:border-primary/50 transition-colors"
            rows={1}
          />

          {/* Character count */}
          {message.length > 0 && (
            <div className="absolute bottom-2 right-2 text-xs text-muted-foreground">
              {message.length}/2000
            </div>
          )}
        </div>

        {/* File Upload Button */}
        <Button
          variant="ghost"
          size="sm"
          disabled={disabled}
          className="flex-shrink-0 hover:bg-accent"
        >
          <FileText className="h-5 w-5" />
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

      {/* Status indicator */}
      {sending && (
        <div className="mt-2 text-xs text-muted-foreground flex items-center gap-2">
          <div className="animate-pulse w-2 h-2 bg-blue-500 rounded-full"></div>
          Цифровой научный руководитель анализирует ваш запрос...
        </div>
      )}

      {/* Tips */}
      {!conversationId && (
        <div className="mt-3 text-xs text-muted-foreground bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950 rounded-lg p-3">
          <div className="font-medium mb-1">💡 Советы для эффективного взаимодействия:</div>
          <ul className="space-y-1">
            <li>• Формулируйте конкретные вопросы о вашем исследовании</li>
            <li>• Указывайте область науки и специфику работы</li>
            <li>• Прикрепляйте файлы для анализа текстов и данных</li>
            <li>• Используйте голосовой ввод для удобства</li>
          </ul>
        </div>
      )}
    </div>
  );
}