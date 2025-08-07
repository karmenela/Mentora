'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '@/types';
import { AI_MODEL, MAX_TOKENS, TEMPERATURE } from '@/lib/constants';
import Button from '@/components/common/Button';
import Input from '@/components/common/Input';

export default function AIChatbotPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      conversation_id: '1',
      message_content: "Hi! I'm your AI college counselor. I'm here to help you with college applications, essay writing, college selection, and any other questions about your academic journey. What would you like to know?",
      is_user_message: false,
      timestamp: new Date().toISOString(),
      created_at: new Date().toISOString(),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [typingMessage, setTypingMessage] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const typeMessage = (message: string, onComplete: () => void) => {
    setIsTyping(true);
    setTypingMessage('');
    let index = 0;
    
    const typeInterval = setInterval(() => {
      if (index < message.length) {
        setTypingMessage(prev => prev + message[index]);
        index++;
      } else {
        clearInterval(typeInterval);
        setIsTyping(false);
        onComplete();
      }
    }, 20); // Adjust speed here (lower = faster)
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!inputMessage.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      conversation_id: '1',
      message_content: inputMessage.trim(),
      is_user_message: true,
      timestamp: new Date().toISOString(),
      created_at: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage.trim(),
          conversationHistory: messages.map(msg => ({
            role: msg.is_user_message ? 'user' : 'assistant',
            content: msg.message_content,
          })),
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const aiMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          conversation_id: '1',
          message_content: data.response,
          is_user_message: false,
          timestamp: new Date().toISOString(),
          created_at: new Date().toISOString(),
          ai_model_used: AI_MODEL,
          token_usage: data.tokenUsage,
        };
        
        // Start typing animation with a small delay for realism
        setTimeout(() => {
          typeMessage(data.response, () => {
            setMessages(prev => [...prev, aiMessage]);
          });
        }, 500);
      } else {
        throw new Error('Failed to get response');
      }
    } catch (error) {
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        conversation_id: '1',
        message_content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment, or feel free to browse our mentor network for personalized guidance.",
        is_user_message: false,
        timestamp: new Date().toISOString(),
        created_at: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const suggestedQuestions = [
    "How do I start my college application process?",
    "What makes a good college essay?",
    "How do I choose the right colleges for me?",
    "What are the differences between early decision and early action?",
    "How can I improve my extracurricular profile?",
    "What should I know about financial aid?",
  ];

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-lighter to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-dark mb-2">
            AI College Counselor
          </h1>
          <p className="text-lg text-neutral-medium">
            Get instant answers to your college application questions
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-xl shadow-mentora overflow-hidden">
          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.is_user_message ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.is_user_message
                      ? 'bg-primary text-white'
                      : 'bg-neutral-offwhite text-neutral-dark'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.message_content}</p>
                  <p className={`text-xs mt-1 ${
                    message.is_user_message ? 'text-primary-lighter' : 'text-neutral-medium'
                  }`}>
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="max-w-xs lg:max-w-md px-4 py-2 rounded-lg bg-neutral-offwhite text-neutral-dark">
                  <p className="text-sm whitespace-pre-wrap">{typingMessage}</p>
                  <div className="flex space-x-1 mt-2">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            )}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-neutral-offwhite text-neutral-dark max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-neutral-medium rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-neutral-medium rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-neutral-medium rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-xs text-neutral-medium">AI is thinking...</span>
                  </div>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="px-6 pb-4">
              <p className="text-sm text-neutral-medium mb-3">Try asking me about:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setInputMessage(question)}
                    className="text-xs bg-primary-lighter text-primary px-3 py-1 rounded-full hover:bg-primary hover:text-white transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Form */}
          <div className="border-t border-neutral-light p-6">
            <form onSubmit={handleSendMessage} className="flex space-x-4">
                          <div className="flex-1">
              <Input
                id="ai-chat-input"
                placeholder="Type your question here..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={isLoading}
                className="w-full"
              />
            </div>
              <Button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                loading={isLoading}
              >
                Send
              </Button>
            </form>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-white rounded-xl shadow-mentora p-6">
          <h3 className="text-lg font-semibold text-neutral-dark mb-4">
            About Your AI Counselor
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-neutral-dark mb-2">What I can help with:</h4>
              <ul className="text-sm text-neutral-medium space-y-1">
                <li>• College application strategies</li>
                <li>• Essay writing tips and feedback</li>
                <li>• College selection guidance</li>
                <li>• Application timeline planning</li>
                <li>• Financial aid information</li>
                <li>• Extracurricular planning</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-neutral-dark mb-2">For personalized guidance:</h4>
              <p className="text-sm text-neutral-medium mb-3">
                While I can provide general advice, nothing beats personalized guidance from experienced mentors who've been through the process themselves.
              </p>
              <Button variant="outline" size="sm" className="w-full">
                Browse Mentors
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 