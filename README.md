# UnifiedChatBot

A multi-provider AI chat application that supports **OpenAI** (GPT) and **Google Gemini** with real-time streaming responses.

---

## Features

* Switch between OpenAI and Google Gemini providers
* Real-time streaming responses using Server-Sent Events
* Live model discovery from provider APIs
* Markdown rendering with `react-markdown` and `remark-gfm`
* Responsive dark-themed interface with an auto-resizing input
* Provider and model selection persisted with `localStorage`

---

## Stack

| Layer     | Technology                                                 |
| --------- | ---------------------------------------------------------- |
| Framework | Next.js 16 (App Router)                                    |
| Language  | TypeScript 5 (strict mode)                                 |
| UI        | React 19, CSS Custom Properties                            |
| AI SDK    | Vercel AI SDK 7 (`ai`, `@ai-sdk/openai`, `@ai-sdk/google`) |
| Streaming | Server-Sent Events via `streamText`                        |
| Markdown  | `react-markdown` + `remark-gfm`                            |

---

## Architecture

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    api/
      chat/route.ts
      models/route.ts
  components/
    ChatHeader.tsx
    ChatMessages.tsx
    ChatInput.tsx
  hooks/
    useChat.ts
    useProvider.ts
  lib/
    providers.ts
```

---

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Rojeets/UnifiedChatBot.git
cd UnifiedChatBot
npm install
```

Create a `.env.local` file:

```env
OPENAI_API_KEY=your_openai_key
GOOGLE_GENERATIVE_AI_API_KEY=your_google_key
```

Run the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## API Routes

| Method | Endpoint      | Description                                     |
| ------ | ------------- | ----------------------------------------------- |
| `GET`  | `/api/models` | Fetch available models from supported providers |
| `POST` | `/api/chat`   | Stream AI responses using Server-Sent Events    |

---

## Author

**Rojit Pokharel**

* Portfolio: https://portfolio.rojitpokharel.com.np
* GitHub: https://github.com/Rojeets
