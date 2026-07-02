'use client';

import { useState, useCallback, useMemo } from 'react';
import { useChat as useVercelChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';

interface UseChatOptions {
  provider: string;
  model: string;
}

export function useChat({ provider, model }: UseChatOptions) {
  const [input, setInput] = useState('');

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: '/api/chat',
        body: { provider, model },
      }),
    [provider, model],
  );

  const chat = useVercelChat({ transport });

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      setInput(e.target.value);
    },
    [],
  );

  const { sendMessage } = chat;

  const handleSubmit = useCallback(
    (e: { preventDefault?: () => void }) => {
      e.preventDefault?.();
      if (input.trim()) {
        sendMessage({ text: input });
        setInput('');
      }
    },
    [input, sendMessage],
  );

  return {
    messages: chat.messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading: chat.status === 'submitted' || chat.status === 'streaming',
    error: chat.error,
    status: chat.status,
    stop: chat.stop,
  };
}
