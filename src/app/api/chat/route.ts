import { streamText } from 'ai';
import { getProvider } from '@/lib/providers';

export async function POST(req: Request) {
  const { messages, provider, model } = await req.json();

  const modelInstance = getProvider(provider, model);

  const result = streamText({
    model: modelInstance,
    messages,
  });

  return result.toTextStreamResponse();
}
