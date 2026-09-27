import { streamText, convertToModelMessages } from 'ai';
import { getProvider } from '@/lib/providers';

export async function POST(req: Request) {
  const { messages, provider, model } = await req.json();

  const modelInstance = getProvider(provider, model);

  const modelMessages = await convertToModelMessages(messages);

  const result = streamText({
    model: modelInstance,
    messages: modelMessages,
  });

  return result.toTextStreamResponse();
}
