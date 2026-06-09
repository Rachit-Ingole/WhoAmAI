<div align="center">

# 🎯 WhoAmAI

**A daily AI guessing game — like Wordle, but you're interrogating an AI.**

Every day, an AI takes on a secret identity. Chat with it, ask questions, and figure out *what it is*.  
Fewer messages = better score. Can you guess it in under 5?

[Play Now](#getting-started) · [How It Works](#how-it-works) · [Deploy Your Own](#deploy)

</div>

---

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Gemini](https://img.shields.io/badge/Gemini_3.1_Flash_Lite-API-blue?logo=google)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ What is this?

WhoAmAI is a daily guessing game powered by Google's Gemini AI. Each day, the AI secretly becomes a new creature — a shark, an owl, a jellyfish — and you have to figure out what it is through conversation.

- 🗓️ **New identity every day** — 30+ animals in rotation
- 💬 **Natural conversation** — ask anything, get playful hints
- 📊 **Score tracking** — fewer messages = better score
- 🏆 **Shared leaderboard** — powered by Upstash Redis, everyone sees the same rankings
- 🎨 **Neobrutalist UI** — bold, 3D, and satisfying to interact with

## 🖼️ Preview

```
┌─────────────────────┬──────────────────────────────────┐
│  🎯 WhoAmAI         │  💬 Chat          DAY 2026-06-10 │
│                     │                                  │
│  📊 Current Game    │         🤔                       │
│     Score: 4        │    What am I today?               │
│     🔍 Guessing...  │                                  │
│                     │  You: Are you a mammal?           │
│  🏆 Leaderboard     │  AI:  Hmm, wouldn't you like     │
│  1. alex    — 3     │       to know! Let's just say     │
│  2. sam     — 5     │       I'm quite comfortable...    │
│  3. jordan  — 7     │                                  │
│                     │  [Ask anything or guess...]  SEND │
└─────────────────────┴──────────────────────────────────┘
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- A free [Gemini API key](https://aistudio.google.com/apikey)

### Install & Run

```bash
# Clone the repo
git clone https://github.com/Rachit-Ingole/WhoAmAI.git
cd whoamai

# Install dependencies
npm install

# Set up your env
cp .env.example .env.local
# Paste your Gemini API key (free from https://aistudio.google.com/apikey)
# Paste your Upstash Redis URL + token (free from https://console.upstash.com)

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start guessing!

## 🎮 How It Works

1. **Daily Rotation** — A deterministic seed based on today's date picks the secret identity
2. **AI Roleplay** — Gemini receives a system prompt telling it *what* it is, with instructions to give playful hints without revealing the answer
3. **Win Detection** — When you guess correctly, the AI responds with a special marker that triggers the win state
4. **Scoring** — Your score = number of messages sent. Lower is better
5. **Persistence** — Game state and leaderboard are saved in `localStorage` — no database, no accounts

## 🏗️ Tech Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 16 (App Router) |
| AI Model | Gemini 3.1 Flash Lite |
| Styling | Vanilla CSS (Neobrutalist) |
| Storage | Upstash Redis (leaderboard) + localStorage (game state) |
| Fonts | Space Grotesk + Space Mono |

## <a id="deploy"></a>☁️ Deploy

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. Push to GitHub
2. Import in Vercel
3. Add environment variables: `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`
4. Deploy — done!

### Any Node.js Host

```bash
npm run build
npm start
```

Set `GEMINI_API_KEY`, `UPSTASH_REDIS_REST_URL`, and `UPSTASH_REDIS_REST_TOKEN` as environment variables on your host.

## 📁 Project Structure

```
whoamai/
├── src/
│   └── app/
│       ├── api/
│       │   ├── chat/
│       │   │   └── route.ts    # Server-side Gemini proxy
│       │   └── leaderboard/
│       │       └── route.ts    # Upstash Redis leaderboard API
│       ├── globals.css         # Neobrutalist design system
│       ├── layout.tsx          # Root layout + metadata
│       └── page.tsx            # Game UI + all client logic
├── .env.example                # API key template
├── .env.local                  # Your API key (gitignored)
└── package.json
```

## 🔒 Privacy

- The Gemini API key lives **server-side only** — never exposed to the browser
- No analytics, no tracking, no cookies
- All game data stays in the player's browser via `localStorage`

## 📝 License

MIT — do whatever you want with it.

---

<div align="center">
  <strong>Built with 🤔 and Gemini</strong>
</div>
