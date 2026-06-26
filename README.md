# ШофьорAI

Bulgarian AI-powered driver assistant — explains fines, generates documents, tracks car reminders.

## Setup

### Prerequisites
- Node.js 18.17 or later
- An Anthropic API key

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Then edit .env.local and add your ANTHROPIC_API_KEY

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/chat` | AI chat assistant (requires API key) |
| `/globa` | Fine analyzer |
| `/dokumenti` | Document generator |
| `/napomnyania` | Car reminders (localStorage) |

## Environment Variables

```
ANTHROPIC_API_KEY=your_anthropic_api_key_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Deploy to Vercel

1. Push to GitHub
2. Import on Vercel
3. Add `ANTHROPIC_API_KEY` in Vercel environment variables
4. Deploy

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Anthropic Claude API (`claude-sonnet-4-20250514`)
- Lucide React icons
