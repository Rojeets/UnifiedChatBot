import type { ProviderConfig } from '@/lib/providers';

const CACHE_TTL = 86_400_000;
let cache: { data: ProviderConfig[]; expiry: number } | null = null;

const OPENAI_API = 'https://api.openai.com/v1/models';
const GOOGLE_API = 'https://generativelanguage.googleapis.com/v1/models';

const CHAT_PREFIXES = ['gpt', 'o1', 'o3', 'gemini'];
const EXCLUDE_PREFIXES = [
  'embedding', 'davinci', 'curie', 'babbage', 'ada',
  'tts', 'whisper', 'dall-e', 'moderation',
  'instruct', 'vision-preview',
];

interface OpenAIModel {
  id: string;
  object: string;
}

interface GoogleModel {
  name: string;
  supportedGenerationMethods?: string[];
}

function isChatModel(id: string): boolean {
  const lower = id.toLowerCase();
  return (
    CHAT_PREFIXES.some((p) => lower.startsWith(p)) &&
    !EXCLUDE_PREFIXES.some((p) => lower.includes(p))
  );
}

function toDisplayName(id: string): string {
  return id
    .split(/-|_/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

async function fetchOpenAIModels(apiKey: string): Promise<ProviderConfig | null> {
  try {
    const res = await fetch(OPENAI_API, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data: { data: OpenAIModel[] } = await res.json();
    const models = data.data
      .filter((m) => m.object === 'model' && isChatModel(m.id))
      .sort((a, b) => a.id.localeCompare(b.id))
      .map((m) => ({ id: m.id, displayName: toDisplayName(m.id) }));
    if (models.length === 0) return null;
    return { id: 'openai', displayName: 'OpenAI', models };
  } catch {
    return null;
  }
}

async function fetchGoogleModels(apiKey: string): Promise<ProviderConfig | null> {
  try {
    const res = await fetch(`${GOOGLE_API}?key=${apiKey}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data: { models: GoogleModel[] } = await res.json();
    const models = data.models
      .filter((m) => {
        const id = m.name.replace('models/', '');
        return (
          isChatModel(id) &&
          m.supportedGenerationMethods?.includes('generateContent')
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((m) => {
        const id = m.name.replace('models/', '');
        return { id, displayName: toDisplayName(id) };
      });
    if (models.length === 0) return null;
    return { id: 'google', displayName: 'Google Gemini', models };
  } catch {
    return null;
  }
}

export async function GET() {
  if (cache && Date.now() < cache.expiry) {
    return Response.json(cache.data);
  }

  const openAIApiKey = process.env.OPENAI_API_KEY;
  const googleApiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  const results = await Promise.all([
    openAIApiKey ? fetchOpenAIModels(openAIApiKey) : Promise.resolve(null),
    googleApiKey ? fetchGoogleModels(googleApiKey) : Promise.resolve(null),
  ]);

  const providers: ProviderConfig[] = results.filter(
    (p): p is ProviderConfig => p !== null,
  );

  cache = { data: providers, expiry: Date.now() + CACHE_TTL };

  return Response.json(providers);
}
