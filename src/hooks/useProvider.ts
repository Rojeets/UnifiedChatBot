'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ProviderConfig } from '@/lib/providers';

const STORAGE_KEY_PROVIDER = 'unified-chat-provider';
const STORAGE_KEY_MODEL = 'unified-chat-model';

function getSaved(key: string, fallback: string): string {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(key) || fallback;
  }
  return fallback;
}

export function useProvider() {
  const [providers, setProviders] = useState<ProviderConfig[]>([]);
  const [selectedProvider, setSelectedProviderState] = useState(() =>
    getSaved(STORAGE_KEY_PROVIDER, ''),
  );
  const [selectedModel, setSelectedModelState] = useState(() =>
    getSaved(STORAGE_KEY_MODEL, ''),
  );

  useEffect(() => {
    fetch('/api/models')
      .then((res) => res.json())
      .then((data: ProviderConfig[]) => {
        setProviders(data);
        if (data.length === 0) return;

        const savedProvider = getSaved(STORAGE_KEY_PROVIDER, '');
        const savedModel = getSaved(STORAGE_KEY_MODEL, '');
        const providerExists = data.find((p) => p.id === savedProvider);
        const providerId = providerExists ? savedProvider : data[0].id;
        const provider = data.find((p) => p.id === providerId);
        const modelExists = provider?.models.find((m) => m.id === savedModel);
        const modelId = modelExists ? savedModel : (provider?.models[0]?.id ?? '');

        setSelectedProviderState(providerId);
        setSelectedModelState(modelId);
      })
      .catch(() => {});
  }, []);

  const setSelectedProvider = useCallback(
    (provider: string) => {
      setSelectedProviderState(provider);
      localStorage.setItem(STORAGE_KEY_PROVIDER, provider);

      const nextProvider = providers.find((p) => p.id === provider);
      const firstModel = nextProvider?.models[0]?.id;
      if (
        firstModel &&
        !nextProvider?.models.find((m) => m.id === selectedModel)
      ) {
        setSelectedModelState(firstModel);
        localStorage.setItem(STORAGE_KEY_MODEL, firstModel);
      }
    },
    [providers, selectedModel],
  );

  const setSelectedModel = useCallback((model: string) => {
    setSelectedModelState(model);
    localStorage.setItem(STORAGE_KEY_MODEL, model);
  }, []);

  const currentProvider = providers.find((p) => p.id === selectedProvider);
  const models = currentProvider?.models ?? [];

  return {
    providers,
    selectedProvider,
    setSelectedProvider,
    selectedModel,
    setSelectedModel,
    models,
  };
}
