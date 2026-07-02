'use client';

import type { ModelInfo } from '@/lib/providers';

interface ModelSelectorProps {
  models: ModelInfo[];
  selectedModel: string;
  onModelChange: (model: string) => void;
  isLoading: boolean;
}

export function ModelSelector({
  models,
  selectedModel,
  onModelChange,
  isLoading,
}: ModelSelectorProps) {
  return (
    <div className="model-select-wrapper">
      <select
        className="model-select"
        value={selectedModel}
        onChange={(e) => onModelChange(e.target.value)}
        disabled={isLoading}
      >
        {models.map((m) => (
          <option key={m.id} value={m.id}>
            {m.displayName}
          </option>
        ))}
      </select>
    </div>
  );
}
