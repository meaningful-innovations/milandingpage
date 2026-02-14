'use client';

import { useEffect, useState, use } from 'react';
import { ChatWidget } from '@/components/chat-widget/ChatWidget';

interface ChatbotConfig {
  welcomeMessage: string;
  theme: {
    primaryColor: string;
    secondaryColor: string;
  };
  model: string;
  temperature: number;
  maxTokens: number;
}

export default function EmbedPage({ params }: { params: Promise<{ departmentId: string }> }) {
  const { departmentId } = use(params);
  const [config, setConfig] = useState<ChatbotConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchConfig = async () => {
      try {
        console.log('Fetching config for department:', departmentId);
        const response = await fetch(`/api/departments/${departmentId}/chatbot`);
        const data = await response.json();
        
        console.log('API Response:', data);
        
        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch chatbot configuration');
        }

        if (!data.chatbotConfig) {
          throw new Error('No chatbot configuration found in response');
        }

        setConfig(data.chatbotConfig);
      } catch (error) {
        console.error('Error fetching chatbot configuration:', error);
        setError(error instanceof Error ? error.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchConfig();
  }, [departmentId]);

  if (loading) {
    return <div>Loading chatbot configuration...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: '20px', color: 'red' }}>
        <h3>Error loading chatbot:</h3>
        <p>{error}</p>
        <p>Department ID: {departmentId}</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div style={{ padding: '20px', color: 'orange' }}>
        <h3>Chatbot configuration not found</h3>
        <p>Department ID: {departmentId}</p>
      </div>
    );
  }

  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <ChatWidget
        departmentId={departmentId}
        theme={{
          primaryColor: config.theme.primaryColor,
          secondaryColor: config.theme.secondaryColor,
          backgroundColor: '#ffffff',
          textColor: '#000000'
        }}
      />
    </div>
  );
} 