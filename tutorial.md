# Building a "Digital Twin" AI Chatbot for Your Portfolio

A comprehensive, beginner-friendly tutorial walking through every line of code behind the AI-powered chat widget on Yang Gao's portfolio site.

---

## Table of Contents

1. [Technology Summary](#1-technology-summary)
2. [High-Level Architecture Walkthrough](#2-high-level-architecture-walkthrough)
3. [Project Structure](#3-project-structure)
4. [Detailed Code Review](#4-detailed-code-review)
   - 4.1 [Career Knowledge Base](#41-career-knowledge-base--datacareeer-knowledgets)
   - 4.2 [Rate Limiter](#42-rate-limiter--librate-limitts)
   - 4.3 [API Route Handler](#43-api-route-handler--appapichatroutets)
   - 4.4 [Chat Widget Component](#44-chat-widget-component--componentschatwidgettsx)
   - 4.5 [CSS Animations](#45-css-animations--appglobalscss)
   - 4.6 [Layout Integration](#46-layout-integration--applayouttsx)
5. [How It All Fits Together](#5-how-it-all-fits-together)
6. [Suggestions for Improvement](#6-suggestions-for-improvement)

---

## 1. Technology Summary

Here is a quick overview of every technology used in this feature and what role it plays:

| Technology | What It Is | Role in This Feature |
|---|---|---|
| **Next.js 16** | A React framework for building full-stack web applications | Provides the project structure, the React frontend, AND the backend API route — all in one project |
| **React 19** | A JavaScript library for building user interfaces | Powers the chat widget UI — buttons, message bubbles, input fields, and all interactive behavior |
| **TypeScript** | JavaScript with static type checking | Catches bugs at development time by ensuring variables, function parameters, and return values have the correct types |
| **OpenAI API** | A cloud API that gives you access to GPT models | The "brain" of the chatbot — it generates intelligent responses to visitor questions |
| **openai (npm package)** | The official OpenAI SDK for JavaScript/TypeScript | Makes it easy to call the OpenAI API from our server-side code |
| **Framer Motion** | An animation library for React | Adds smooth open/close animations to the chat panel and fade-in effects on messages |
| **Tailwind CSS** | A utility-first CSS framework | Used for global styles and CSS variables (the chat widget itself uses inline styles) |
| **CSS Custom Properties** | Native browser feature (`--cyan`, `--bg`, etc.) | Lets us define colors once and reuse them everywhere — the chat widget matches the site's theme |

### Key Concepts for Beginners

- **Client Component vs. Server Component**: In Next.js, components are "server components" by default — they render on the server. Adding `"use client"` at the top of a file makes it a "client component" that runs in the browser (needed for interactivity like `useState`, `onClick`, etc.)
- **API Route**: A file inside `app/api/` that acts as a backend endpoint. When the browser sends a request to `/api/chat`, Next.js runs the code in that file on the server — the browser never sees this code.
- **Streaming**: Instead of waiting for the entire AI response before showing it, we receive it word-by-word and display each piece as it arrives. This creates the "typing" effect you see in ChatGPT.
- **Rate Limiting**: A technique to prevent abuse — we limit each visitor to 10 requests per minute so nobody can rack up a huge API bill.

---

## 2. High-Level Architecture Walkthrough

Here is the journey of a single chat message, from the moment a visitor clicks "Send" to the moment they see the AI's response:

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                         │
│                                                                 │
│  1. Visitor types "What's your tech stack?" and clicks Send     │
│  2. ChatWidget adds the message to the UI immediately           │
│  3. ChatWidget sends a POST request to /api/chat                │
│  4. ChatWidget reads the streaming response chunk by chunk      │
│  5. Each chunk is appended to the assistant message bubble      │
│                                                                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTP POST (fetch)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SERVER (API Route)                           │
│                                                                 │
│  6. route.ts receives the request                               │
│  7. Rate limiter checks if this IP has exceeded 10 req/min      │
│  8. Input validation ensures the messages are well-formed       │
│  9. route.ts calls OpenAI API with:                             │
│     - System prompt (career knowledge base)                     │
│     - Full conversation history                                 │
│ 10. OpenAI streams back tokens (words/fragments)                │
│ 11. route.ts forwards each token to the browser as it arrives   │
│                                                                 │
└──────────────────────────┬──────────────────────────────────────┘
                           │ HTTPS (OpenAI SDK)
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                      OpenAI API (External)                       │
│                                                                 │
│ 12. GPT-4o-mini reads the system prompt to "become" Yang        │
│ 13. It generates a response based on Yang's career data         │
│ 14. Tokens are streamed back to our server                      │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Why This Architecture?

- **Security**: The OpenAI API key lives on the server (in `.env.local`). The browser never sees it. If we called OpenAI directly from the browser, anyone could inspect the network tab and steal the key.
- **Control**: The server can validate input, rate-limit requests, and log errors — things we can't reliably do in the browser (users can disable client-side JavaScript).
- **Simplicity**: Next.js lets us put the frontend AND backend in the same project. No separate Express server needed.

---

## 3. Project Structure

Here are the files we created or modified, and how they relate:

```
portfolio/
├── .env.local                    ← NEW: OpenAI API key (secret, never committed to git)
├── data/
│   └── career-knowledge.ts       ← NEW: All career data formatted as a system prompt
├── lib/
│   └── rate-limit.ts             ← NEW: Prevents API abuse (10 requests/min/IP)
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          ← NEW: Server-side API endpoint
│   ├── globals.css               ← MODIFIED: Added chat animations
│   └── layout.tsx                ← MODIFIED: Added <ChatWidget /> to the page
├── components/
│   └── ChatWidget.tsx            ← NEW: The entire chat UI
└── package.json                  ← MODIFIED: Added "openai" dependency
```

---

## 4. Detailed Code Review

### 4.1 Career Knowledge Base — `data/career-knowledge.ts`

This file is the chatbot's "memory." It contains everything the AI knows about Yang, formatted as a **system prompt** — a special instruction that tells the AI how to behave.

```typescript
export const SYSTEM_PROMPT = `You are Yang Gao's Digital Twin — an AI assistant that
represents Yang and answers questions about his career, skills, projects, and
professional background. Speak in first person as Yang. Be professional but friendly
and conversational. Keep responses concise (2-4 paragraphs max).

If asked about topics unrelated to Yang's career, skills, or professional life,
politely redirect: "That's a great question, but I'm best suited to chat about
my professional background!"

---

## About Me
I'm Yang Gao, a Software Engineer with 4+ years of experience...

## Work Experience
### Innovation AI — Software Engineer (Oct 2025 – Nov 2025, San Jose, CA)
- Built a GenAI RAG service using LangChain + pgvector...
...

## Technical Skills
- Cloud & Infrastructure: GCP, Kubernetes (GKE), Docker, Helm...
...

## Key Projects
1. **GenAI RAG Service** — Production-grade Retrieval-Augmented Generation system...
...

## Contact
- Email: yanggao0805@gmail.com
- LinkedIn: linkedin.com/in/yanggao-04a1bb38a
`;
```

**Key takeaways for beginners:**

- **`export const`** — This makes the variable available to other files. Any file can `import { SYSTEM_PROMPT } from "@/data/career-knowledge"` to use it.
- **Template literal (backticks)** — The backtick characters (`` ` ``) allow multi-line strings in JavaScript. Regular quotes (`"` or `'`) don't support line breaks.
- **System prompt** — This is NOT shown to the visitor. It's a hidden instruction sent to the AI before every conversation. Think of it as "whispering in the AI's ear" before each chat.
- **Why a separate file?** — Keeping data separate from logic is a best practice. If Yang gets a new job, we update this one file — no need to touch the API route or chat widget.

---

### 4.2 Rate Limiter — `lib/rate-limit.ts`

This module prevents abuse by limiting how many requests each visitor (identified by IP address) can make per minute. It uses the **token bucket algorithm** — imagine each visitor has a bucket of 10 tokens, and each request costs one token. Tokens refill over time.

```typescript
const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 10;
const CLEANUP_INTERVAL_MS = 600_000; // 10 minutes
```

**What are these constants?**
- `WINDOW_MS` — The time window for rate limiting (60 seconds). The `_` in `60_000` is a numeric separator — it's the same as writing `60000` but easier to read.
- `MAX_REQUESTS` — Maximum 10 requests per minute per IP address.
- `CLEANUP_INTERVAL_MS` — Every 10 minutes, we clean up data for visitors who have left.

```typescript
interface BucketEntry {
  tokens: number;      // How many requests this IP has left
  lastRefill: number;  // Timestamp of the last token refill
}

const buckets = new Map<string, BucketEntry>();
```

**What is a `Map`?**
A `Map` is like a dictionary — it stores key-value pairs. Here, the key is an IP address (e.g., `"192.168.1.1"`) and the value is a `BucketEntry` object tracking that visitor's remaining tokens.

**Why is it declared at the module level (outside any function)?**
Because it needs to persist across multiple requests. Each time a visitor sends a message, the same `buckets` Map is checked and updated. If it were inside a function, it would be recreated (empty) on every call.

```typescript
let cleanupTimer: ReturnType<typeof setInterval> | null = null;

function ensureCleanup() {
  if (cleanupTimer) return;
  cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [ip, entry] of buckets) {
      if (now - entry.lastRefill > CLEANUP_INTERVAL_MS) {
        buckets.delete(ip);
      }
    }
    if (buckets.size === 0 && cleanupTimer) {
      clearInterval(cleanupTimer);
      cleanupTimer = null;
    }
  }, CLEANUP_INTERVAL_MS);
}
```

**What does `ensureCleanup` do?**
It starts a background timer that runs every 10 minutes to delete old entries from the `buckets` Map. Without this, the Map would grow forever as new visitors arrive — a **memory leak**. Once the Map is empty, it stops the timer to save resources.

**What is `ReturnType<typeof setInterval>`?**
This is a TypeScript utility type. `setInterval` returns a timer ID (a number in Node.js). This type annotation tells TypeScript "this variable holds whatever type `setInterval` returns."

```typescript
export function checkRateLimit(ip: string): {
  allowed: boolean;
  retryAfter?: number;
} {
  ensureCleanup();

  const now = Date.now();
  const entry = buckets.get(ip);

  // First request from this IP — create a new bucket
  if (!entry) {
    buckets.set(ip, { tokens: MAX_REQUESTS - 1, lastRefill: now });
    return { allowed: true };
  }

  // Refill tokens based on elapsed time
  const elapsed = now - entry.lastRefill;
  const refill = Math.floor((elapsed / WINDOW_MS) * MAX_REQUESTS);

  if (refill > 0) {
    entry.tokens = Math.min(MAX_REQUESTS, entry.tokens + refill);
    entry.lastRefill = now;
  }

  // Consume a token if available
  if (entry.tokens > 0) {
    entry.tokens -= 1;
    return { allowed: true };
  }

  // No tokens left — calculate retry delay
  const retryAfter = Math.ceil(
    (WINDOW_MS - (now - entry.lastRefill)) / 1000
  );
  return { allowed: false, retryAfter: Math.max(1, retryAfter) };
}
```

**Step-by-step logic:**
1. Start the cleanup timer if it's not running.
2. Look up the visitor's IP in the Map.
3. **New visitor?** → Give them `MAX_REQUESTS - 1` tokens (minus 1 because this request uses one).
4. **Returning visitor?** → Calculate how many tokens have refilled since their last request, then add them back (capped at `MAX_REQUESTS`).
5. **Tokens available?** → Subtract 1 and allow the request.
6. **No tokens?** → Deny the request and tell them how many seconds to wait (`retryAfter`).

---

### 4.3 API Route Handler — `app/api/chat/route.ts`

This is the backend of the chatbot. In Next.js, any file at `app/api/<path>/route.ts` automatically becomes an API endpoint at that URL path. Our file at `app/api/chat/route.ts` becomes `POST /api/chat`.

#### Imports and Setup

```typescript
import { NextRequest } from "next/server";
import OpenAI from "openai";
import { SYSTEM_PROMPT } from "@/data/career-knowledge";
import { checkRateLimit } from "@/lib/rate-limit";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
```

- **`NextRequest`** — A Next.js class that represents an incoming HTTP request, with helpers for reading headers, JSON body, etc.
- **`OpenAI`** — The SDK client. We initialize it once at the module level with our API key.
- **`process.env.OPENAI_API_KEY`** — This reads the `OPENAI_API_KEY` variable from the `.env.local` file. Environment variables are the standard way to handle secrets in web applications — they're loaded into memory at startup but never included in the code bundle sent to browsers.
- **`@/`** — This is a path alias configured in `tsconfig.json`. `@/data/career-knowledge` means `<project-root>/data/career-knowledge`. It's more readable than relative paths like `../../../data/career-knowledge`.

#### The Message Type

```typescript
interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
```

This defines the shape of each message in the conversation. The `role` field uses a **union type** (`"user" | "assistant"`) — it can only be one of these two exact strings. TypeScript will show an error if you try to set it to anything else.

#### Rate Limiting

```typescript
export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    req.headers.get("x-real-ip") ??
    "unknown";

  const { allowed, retryAfter } = checkRateLimit(ip);
  if (!allowed) {
    return new Response(
      JSON.stringify({ error: "Too many requests. Please try again shortly." }),
      {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(retryAfter),
        },
      }
    );
  }
```

**Breaking this down:**

- **`export async function POST`** — Next.js convention: exporting a function named `POST` from a route file handles HTTP POST requests to that URL. You can also export `GET`, `PUT`, `DELETE`, etc.
- **IP address extraction** — When your site is behind a load balancer or CDN (like Vercel), the real visitor IP is in the `x-forwarded-for` header, not the direct connection IP. The `?.` is optional chaining — if `get()` returns `null`, it skips the `.split()` instead of crashing. The `??` is the nullish coalescing operator — it provides a fallback if the left side is `null` or `undefined`.
- **HTTP 429** — The standard status code for "Too Many Requests." The `Retry-After` header tells the client how many seconds to wait.

#### Input Validation

```typescript
  let messages: ChatMessage[];
  try {
    const body = await req.json();
    messages = body.messages;
  } catch {
    return new Response(
      JSON.stringify({ error: "Invalid request body." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  if (
    !Array.isArray(messages) ||
    messages.length === 0 ||
    messages.length > 20
  ) {
    return new Response(
      JSON.stringify({ error: "Messages must be an array of 1–20 items." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const totalLength = messages.reduce((sum, m) => sum + (m.content?.length ?? 0), 0);
  if (totalLength > 10_000) {
    return new Response(
      JSON.stringify({ error: "Total message content too long." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }

  const last = messages[messages.length - 1];
  if (last.role !== "user") {
    return new Response(
      JSON.stringify({ error: "Last message must be from user." }),
      { status: 400, headers: { "Content-Type": "application/json" } }
    );
  }
```

**Why validate so carefully?**
This is a public API endpoint — anyone can send requests to it, not just our chat widget. A malicious user could use `curl` or Postman to send garbage data. Validation protects us from:
- **Crashes** — `req.json()` throws if the body isn't valid JSON.
- **Cost abuse** — Limiting to 20 messages and 10,000 characters prevents someone from sending an enormous conversation to the OpenAI API (which we pay for per token).
- **Logic errors** — The last message must be from the user (because the AI needs something to respond to).

**What is `.reduce()`?**
It "reduces" an array to a single value by applying a function to each element. Here it sums up the `.content.length` of every message.

#### Streaming the OpenAI Response

```typescript
  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_tokens: 1024,
      stream: true,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
    });
```

**Key parameters:**
- **`model: "gpt-4o-mini"`** — The GPT-4o Mini model. It's fast, cheap (~15x cheaper than GPT-4o), and smart enough for career Q&A.
- **`max_tokens: 1024`** — Limits the response length. 1024 tokens is roughly 750 words — plenty for a conversational answer.
- **`stream: true`** — This is the magic. Instead of waiting for the complete response, OpenAI sends it piece by piece (token by token). This is what creates the "typing" effect.
- **`messages` array** — The full conversation context. The system prompt comes first (hidden from the user), followed by all the user/assistant messages so far. The `...` (spread operator) unpacks the array inline.

```typescript
    const encoder = new TextEncoder();

    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.choices[0]?.delta?.content;
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
          controller.close();
        } catch (err) {
          console.error("Stream error:", err);
          controller.error(err);
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache",
      },
    });
```

**This is the most complex part. Let's break it down:**

1. **`TextEncoder`** — Converts JavaScript strings to `Uint8Array` bytes. Streams work with bytes, not strings.
2. **`ReadableStream`** — A Web API that represents a stream of data. Think of it as a pipe — we push data in one end, and the browser reads it from the other end.
3. **`start(controller)`** — Called when the stream is created. The `controller` lets us push data (`enqueue`) and signal when we're done (`close`).
4. **`for await (const chunk of stream)`** — This is an **async iterator**. The OpenAI SDK returns chunks one at a time. Each `chunk` contains a small piece of the AI's response.
5. **`chunk.choices[0]?.delta?.content`** — OpenAI's response format. Each chunk has a `choices` array, and each choice has a `delta` (the new piece of text since the last chunk). We extract just the text content.
6. **`controller.enqueue(encoder.encode(text))`** — Encode the text to bytes and push it into our stream.
7. **`controller.close()`** — Signal that there's no more data coming.

The net effect: as OpenAI sends us words, we immediately forward them to the browser. The browser sees the response appearing in real-time, word by word.

---

### 4.4 Chat Widget Component — `components/ChatWidget.tsx`

This is the largest file and contains the entire chat UI. Let's go through it section by section.

#### The "use client" Directive

```typescript
"use client";
```

This must be the very first line. It tells Next.js this component runs in the **browser**, not on the server. We need this because we use:
- `useState` — to track whether the chat is open, what messages exist, etc.
- `useRef` — to reference DOM elements (the textarea, the scroll anchor)
- `useEffect` — to run side effects (auto-scroll, auto-focus)
- Event handlers — `onClick`, `onKeyDown`, etc.

None of these work on the server — they require a browser.

#### Imports and Types

```typescript
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}
```

- **React hooks** — `useState` stores data that changes over time, `useRef` holds references to DOM elements, `useEffect` runs code after renders, `useCallback` memoizes functions.
- **Framer Motion** — `motion` wraps HTML elements to add animations. `AnimatePresence` enables exit animations (when elements are removed from the page).
- **`Message` interface** — Each message has a unique `id`, a `role` (who sent it), and `content` (the text).

#### Constants

```typescript
const SUGGESTIONS = [
  "What's your tech stack?",
  "Tell me about your HSBC experience",
  "What GenAI projects have you built?",
  "Are you open to work?",
];

const GREETING: Message = {
  id: "greeting",
  role: "assistant",
  content:
    "Hey! I'm Yang's Digital Twin — an AI that knows everything about his career...",
};
```

- **`SUGGESTIONS`** — Pre-written questions shown as clickable chips. These help visitors who don't know what to ask.
- **`GREETING`** — The first message shown when the chat opens. It's hardcoded (not from the AI) so it appears instantly without an API call.

#### State Management

```typescript
export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
```

**Each `useState` call creates a piece of state:**

| State Variable | Type | Purpose |
|---|---|---|
| `isOpen` | `boolean` | Is the chat panel visible? |
| `messages` | `Message[]` | The full conversation history (starts with the greeting) |
| `input` | `string` | What the user is currently typing |
| `isStreaming` | `boolean` | Is the AI currently generating a response? |
| `hasOpened` | `boolean` | Has the user ever opened the chat? (controls pulse animation) |

**Each `useRef` call creates a persistent reference:**

| Ref | Points To | Purpose |
|---|---|---|
| `messagesEndRef` | An invisible `<div>` at the bottom of the message list | Used to auto-scroll to the latest message |
| `textareaRef` | The input `<textarea>` | Used to auto-focus and reset height |

#### Effects (Side Effects)

```typescript
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);
```

- **Auto-scroll**: Every time `messages` changes (new message added or streaming text updated), we smoothly scroll to the bottom so the user always sees the latest text.
- **Auto-focus**: When the chat panel opens, we focus the textarea so the user can start typing immediately.
- **`useCallback`**: Wraps `scrollToBottom` so it's not recreated on every render — this prevents the `useEffect` from running unnecessarily.

#### The `sendMessage` Function

This is the core logic. Let's trace through it step by step:

```typescript
  const sendMessage = async (text: string) => {
    if (!text.trim() || isStreaming) return;
```
**Guard clause**: Don't send empty messages or send while already waiting for a response.

```typescript
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text.trim(),
    };

    const assistantMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: "assistant",
      content: "",
    };
```
**Create two message objects**: The user's message (with their text) and an empty assistant message (a placeholder that will be filled as the AI streams its response). Using `Date.now()` as the ID ensures uniqueness.

```typescript
    const updatedMessages = [...messages, userMsg];
    setMessages([...updatedMessages, assistantMsg]);
    setInput("");
    setIsStreaming(true);
```
**Update the UI immediately**: Add both messages to the state, clear the input, and flag that we're streaming. The empty assistant message bubble will show the typing indicator.

```typescript
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages
            .filter((m) => m.id !== "greeting")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
```
**Send the request to our API route**: We serialize the conversation history as JSON. Notice we `.filter()` out the greeting message — it's a UI-only message, not part of the actual AI conversation.

```typescript
      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Request failed." }));
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id
              ? { ...m, content: err.error || "Something went wrong." }
              : m
          )
        );
        setIsStreaming(false);
        return;
      }
```
**Error handling**: If the server returns a non-200 status (like 429 for rate limiting), we show the error message in the assistant's bubble instead of the AI response.

```typescript
      const reader = res.body?.getReader();
      if (!reader) throw new Error("No reader");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        accumulated += decoder.decode(value, { stream: true });
        const current = accumulated;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantMsg.id ? { ...m, content: current } : m
          )
        );
      }
```
**The streaming loop — this is where the magic happens:**

1. `res.body?.getReader()` — Gets a `ReadableStreamDefaultReader` from the response body.
2. `reader.read()` — Reads the next chunk. Returns `{ done: true }` when the stream ends.
3. `decoder.decode(value, { stream: true })` — Converts raw bytes back into a string. The `{ stream: true }` option tells the decoder that more data is coming (important for multi-byte characters like emoji).
4. `accumulated += ...` — We build up the full response string.
5. `setMessages(...)` — We update React state, which triggers a re-render, which shows the new text on screen.

This loop runs many times per second as chunks arrive, creating the smooth "typing" effect.

```typescript
    } catch {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantMsg.id
            ? { ...m, content: "Sorry, something went wrong. Please try again." }
            : m
        )
      );
    } finally {
      setIsStreaming(false);
    }
  };
```
**Cleanup**: If anything throws (network error, etc.), show a friendly error message. The `finally` block always runs, ensuring `isStreaming` is reset even if there's an error.

#### Input Handling

```typescript
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };
```

- **Enter to send**: Pressing Enter sends the message. Shift+Enter inserts a newline (for multi-line messages). `e.preventDefault()` stops the default Enter behavior (which would add a newline).
- **Auto-resize textarea**: As the user types, the textarea grows to fit the content (up to 120px max). The trick: set height to `"auto"` first (shrinks to minimum), then set it to `scrollHeight` (the natural height of the content).

#### The JSX (UI)

The component renders two main pieces:

**1. Floating Button** (visible when chat is closed):
```tsx
<AnimatePresence>
  {!isOpen && (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleOpen}
      className={!hasOpened ? "chat-pulse" : ""}
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        // ... circular button with gradient
      }}
    >
      {/* Chat bubble SVG icon */}
    </motion.button>
  )}
</AnimatePresence>
```

- `AnimatePresence` enables the exit animation when `isOpen` becomes `true`.
- `initial` / `animate` / `exit` define the animation states.
- `whileHover` / `whileTap` add interactive micro-animations.
- `chat-pulse` class adds a glowing pulse animation (defined in CSS) until the user first opens the chat.

**2. Chat Panel** (visible when chat is open):
The panel is a flexbox column with three sections:
- **Header** — Avatar, title "Yang's Digital Twin," green status dot, close button
- **Messages area** — Scrollable list of message bubbles + suggestion chips
- **Input bar** — Auto-resizing textarea + send button

Each message bubble is styled differently based on `role`:
- **User messages**: Right-aligned, cyan-tinted background, rounded except bottom-right corner
- **Assistant messages**: Left-aligned, subtle glass background, rounded except bottom-left corner

#### The Typing Indicator

```typescript
function TypingIndicator() {
  return (
    <span style={{ display: "inline-flex", gap: "4px", alignItems: "center", height: "20px" }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="typing-dot"
          style={{
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "var(--cyan)",
            animationDelay: `${i * 0.15}s`,
          }}
        />
      ))}
    </span>
  );
}
```

Three small cyan dots that bounce with staggered timing. Each dot gets a slightly different `animationDelay` so they bounce in sequence, creating the classic "someone is typing..." effect. The animation is defined in `globals.css`.

#### Mobile Responsiveness

```tsx
<style>{`
  @media (max-width: 768px) {
    .chat-panel {
      width: calc(100vw - 16px) !important;
      height: calc(100vh - 80px) !important;
      bottom: 8px !important;
      right: 8px !important;
    }
  }
`}</style>
```

On screens narrower than 768px (phones), the chat panel expands to nearly full-screen. The `!important` overrides the inline styles. `calc(100vw - 16px)` means "100% of viewport width minus 16px of margin."

---

### 4.5 CSS Animations — `app/globals.css`

We added these animations to the existing stylesheet:

```css
/* Glowing pulse on the chat button before first open */
@keyframes chat-pulse {
  0%, 100% {
    box-shadow: 0 0 20px rgba(0,212,255,0.3), 0 0 60px rgba(123,47,255,0.15),
                0 4px 20px rgba(0,0,0,0.4);
  }
  50% {
    box-shadow: 0 0 30px rgba(0,212,255,0.5), 0 0 80px rgba(123,47,255,0.25),
                0 4px 20px rgba(0,0,0,0.4);
    transform: scale(1.05);
  }
}

/* Bouncing dots for the typing indicator */
@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-4px); opacity: 1; }
}

.chat-pulse { animation: chat-pulse 2s ease-in-out infinite; }
.typing-dot { animation: typing-bounce 1.2s ease-in-out infinite; }
```

**How `@keyframes` works:**
- You define animation states at specific percentages (0% = start, 100% = end).
- The browser smoothly transitions between these states.
- `infinite` means the animation loops forever.
- `ease-in-out` means it starts slow, speeds up in the middle, then slows down at the end.

```css
/* Custom scrollbar for the message area */
.chat-scrollbar::-webkit-scrollbar { width: 3px; }
.chat-scrollbar::-webkit-scrollbar-track { background: transparent; }
.chat-scrollbar::-webkit-scrollbar-thumb { background: rgba(123,47,255,0.3); border-radius: 2px; }
.chat-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(123,47,255,0.5); }
```

Custom scrollbar that's thin, purple, and subtle — matching the site's dark theme. Note: these selectors only work in WebKit browsers (Chrome, Safari, Edge). Firefox users will see the default scrollbar.

---

### 4.6 Layout Integration — `app/layout.tsx`

```typescript
import ChatWidget from "@/components/ChatWidget";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
```

**Why put it here?**
The root layout wraps every page. By placing `<ChatWidget />` here, the chat button appears on every page of the site — visitors can open it from any section.

**Server Component importing Client Component:**
`layout.tsx` is a Server Component (no `"use client"` directive), but it imports `ChatWidget` which is a Client Component. This is perfectly fine in Next.js — the server renders the layout structure, and the browser takes over for the interactive ChatWidget.

---

## 5. How It All Fits Together

Here's the complete data flow, connecting all the files:

```
                    layout.tsx
                        │
                        │ renders
                        ▼
                  ChatWidget.tsx
                   (Client Component)
                        │
                        │ fetch("/api/chat", { messages })
                        ▼
                  app/api/chat/route.ts
                   (Server-side Route Handler)
                        │
                ┌───────┼───────┐
                │       │       │
                ▼       ▼       ▼
          rate-limit.ts  │  career-knowledge.ts
          (checks IP)    │  (SYSTEM_PROMPT)
                         │
                         ▼
                    OpenAI API
                    (gpt-4o-mini)
                         │
                         │ streaming tokens
                         ▼
                  route.ts forwards via ReadableStream
                         │
                         │ streaming bytes
                         ▼
                  ChatWidget.tsx reads with getReader()
                         │
                         │ setMessages() on each chunk
                         ▼
                  React re-renders message bubble
                  (user sees text appear word by word)
```

---

## 6. Suggestions for Improvement

After reviewing the code, here are areas that could be enhanced:

### 1. Markdown Rendering in Responses
**Issue**: The AI's responses are rendered as plain text with `whiteSpace: "pre-wrap"`. If the AI uses markdown formatting (bold, bullet points, code blocks), it appears as raw characters like `**bold**` instead of **bold**.
**Fix**: Install `react-markdown` and use it to render assistant messages. This would make responses with lists, bold text, and code blocks look much more polished.

### 2. Conversation Persistence
**Issue**: Refreshing the page loses the entire conversation. If a visitor accidentally closes the tab or refreshes, their chat history is gone.
**Fix**: Save messages to `localStorage` and restore them on mount. Add a "Clear chat" button in the header for when users want to start fresh.

### 3. Abort Controller for Streaming
**Issue**: If the user closes the chat panel while a response is streaming, the fetch continues running in the background, wasting API tokens.
**Fix**: Use an `AbortController` to cancel the fetch request when the chat closes or when the component unmounts. Pass `signal: controller.signal` to the `fetch` call.

### 4. Accessibility Improvements
**Issue**: The chat widget has basic `aria-label` attributes but lacks a few accessibility features.
**Fix**: Add `role="log"` and `aria-live="polite"` to the messages container so screen readers announce new messages. Add keyboard shortcut (e.g., Escape to close). Ensure focus trapping within the open chat panel.

### 5. Client-Side Rate Limiting
**Issue**: The rate limiter only works server-side. The client still sends the request and waits for a 429 response, which feels sluggish.
**Fix**: Add a simple client-side cooldown (e.g., disable the send button for 1 second after sending). This provides instant feedback and reduces unnecessary network requests.

### 6. Firefox Scrollbar Compatibility
**Issue**: The custom scrollbar styles (`::-webkit-scrollbar`) only work in Chrome/Safari/Edge. Firefox shows its default scrollbar which looks inconsistent with the dark theme.
**Fix**: Add `scrollbar-width: thin; scrollbar-color: rgba(123,47,255,0.3) transparent;` to the `.chat-scrollbar` class for Firefox support.

### 7. Error Retry Mechanism
**Issue**: If a request fails (network error, server error), the user has to manually re-type and send their message.
**Fix**: Add a "Retry" button on error messages that re-sends the last user message.

### 8. Inline Styles Could Be Extracted
**Issue**: The ChatWidget uses extensive inline `style={{}}` objects, which makes the component quite long (~550 lines) and harder to scan.
**Fix**: Extract the styling into CSS modules or a separate styles object. This would make the JSX cleaner and more readable. However, note that inline styles are a valid pattern and the existing portfolio components all follow this convention, so this is a style preference rather than a bug.
