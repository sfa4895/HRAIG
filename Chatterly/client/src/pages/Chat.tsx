import React, { useState, useEffect } from 'react';
import { AISidebar } from '../components/ai-chat/AISidebar';
import { AIMessages } from '../components/ai-chat/AIMessages';
import { AIInput } from '../components/ai-chat/AIInput';
import { AIConversation, AIMessage } from '../types/ai-chat';
import { useAuth } from '../contexts/AuthContext';
import { Badge } from '../components/ui/badge';
import { Bot, Sparkles, Brain, Microscope, BookOpen, Lightbulb } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

export function Chat() {
  const [selectedConversation, setSelectedConversation] = useState<AIConversation | null>(null);
  const [messages, setMessages] = useState<AIMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    console.log('Digital Scientific Supervisor AI Chat component mounted');
  }, []);

  const handleConversationSelect = (conversation: AIConversation) => {
    console.log('Selected conversation:', conversation.title);
    setSelectedConversation(conversation);
    setMessages(conversation.messages || []);
  };

  const handleNewConversation = () => {
    console.log('Starting new scientific consultation');
    setMessages([]);
  };

  const handleMessageSent = async (aiResponse: AIMessage, conversationId: string) => {
    // Add user message first
    const userMessage: AIMessage = {
      _id: uuidv4(),
      content: messages.length > 0 ? '' : 'User message', // This would be the actual user message
      role: 'user',
      timestamp: new Date()
    };

    // Get the last message from the input (we need to track this better)
    const lastUserInput = document.querySelector('textarea')?.value || '';
    if (lastUserInput) {
      userMessage.content = lastUserInput;
    }

    setMessages(prev => [...prev, userMessage]);

    // Show typing indicator
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);

    // Update conversation if needed
    if (!selectedConversation || selectedConversation._id !== conversationId) {
      const newConversation: AIConversation = {
        _id: conversationId,
        title: userMessage.content.slice(0, 50) + (userMessage.content.length > 50 ? '...' : ''),
        messages: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      setSelectedConversation(newConversation);
    }

    console.log('Scientific consultation completed');
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Sidebar */}
      <AISidebar
        selectedConversation={selectedConversation}
        onConversationSelect={handleConversationSelect}
        onNewConversation={handleNewConversation}
      />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 via-purple-600 to-teal-600 flex items-center justify-center text-white relative">
              <Brain className="h-6 w-6" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Sparkles className="h-2 w-2 text-white" />
              </div>
            </div>
            <div>
              <h2 className="font-semibold text-lg flex items-center gap-2">
                Цифровой научный руководитель
                <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs">
                  ИИ
                </Badge>
              </h2>
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                {isTyping ? (
                  <>
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-1 h-1 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    Анализирую ваш запрос...
                  </>
                ) : (
                  <>
                    <Microscope className="h-3 w-3" />
                    Готов помочь с вашими исследованиями
                  </>
                )}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs bg-gradient-to-r from-green-100 to-teal-100 dark:from-green-900 dark:to-teal-900 px-3 py-1 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-700 dark:text-green-300 font-medium">Онлайн</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <BookOpen className="h-3 w-3" />
              <span>База знаний: 50M+ статей</span>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <AIMessages messages={messages} isTyping={isTyping} />

        {/* Message Input */}
        <AIInput
          conversationId={selectedConversation?._id || null}
          onMessageSent={handleMessageSent}
          disabled={isTyping}
        />
      </div>
    </div>
  );
}