'use client';

import { ModelSelector } from './ModelSelector';
import type { ProviderConfig, ModelInfo } from '@/lib/providers';

interface ChatHeaderProps {
  providers: ProviderConfig[];
  selectedProvider: string;
  selectedModel: string;
  models: ModelInfo[];
  onProviderChange: (provider: string) => void;
  onModelChange: (model: string) => void;
  isLoading: boolean;
}

export function ChatHeader({
  providers,
  selectedProvider,
  selectedModel,
  models,
  onProviderChange,
  onModelChange,
  isLoading,
}: ChatHeaderProps) {
  return (
    <header className="chat-header">
      <div className="chat-header-left">
        <div className="chat-header-logo">🤖</div>
        <h1 className="chat-header-title">Unified AI Chat</h1>
      </div>
      <div className="chat-header-controls">
        <div className="provider-toggle">
          {providers.map((p) => (
            <button
              key={p.id}
              className={`provider-btn ${selectedProvider === p.id ? 'active' : ''}`}
              onClick={() => onProviderChange(p.id)}
            >
              {p.displayName}
            </button>
          ))}
        </div>
        <ModelSelector
          models={models}
          selectedModel={selectedModel}
          onModelChange={onModelChange}
          isLoading={isLoading}
        />
      </div>
    </header>
  );
}
