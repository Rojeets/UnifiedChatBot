'use client';

import { ChatHeader } from '@/components/ChatHeader';
import { ChatMessages } from '@/components/ChatMessages';
import { ChatInput } from '@/components/ChatInput';
import { useChat } from '@/hooks/useChat';
import { useProvider } from '@/hooks/useProvider';

export default function Home() {
  const {
    providers,
    selectedProvider,
    setSelectedProvider,
    selectedModel,
    setSelectedModel,
    models,
  } = useProvider();

  const { messages, input, handleInputChange, handleSubmit, isLoading, error } =
    useChat({
      provider: selectedProvider,
      model: selectedModel,
    });

  return (
    <div className="app-container">
      <ChatHeader
        providers={providers}
        selectedProvider={selectedProvider}
        selectedModel={selectedModel}
        models={models}
        onProviderChange={setSelectedProvider}
        onModelChange={setSelectedModel}
        isLoading={isLoading}
      />
      <ChatMessages messages={messages} isLoading={isLoading} />
      <ChatInput
        input={input}
        handleInputChange={handleInputChange}
        handleSubmit={handleSubmit}
        isLoading={isLoading}
      />
      {error && <div className="error-toast">{error.message}</div>}
    </div>
  );
}
