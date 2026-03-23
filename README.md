# TradeContent Pro

AI-powered marketing content generator for trading companies. Transform rough product information into compelling selling points, LinkedIn posts, and professional outreach emails.

## Features

- 🤖 **AI-Powered**: Uses Google Gemini 1.5 Pro for high-quality content generation
- 🖼️ **Image Support**: Upload product images for AI visual analysis
- 📋 **Three Output Types**:
  - Selling Points (5 key benefits)
  - LinkedIn Post (professional B2B content)
  - Outreach Email (cold email template)
- 📱 **Responsive Design**: Works on desktop and mobile
- ⚡ **Fast & Lightweight**: No database required, pure memory processing

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Google Gemini API
- Cloudflare Pages

## Getting Started

### 1. Clone and Install

```bash
git clone <your-repo>
cd trade-content-gen
npm install
```

### 2. Set up Environment Variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Gemini API key:
```
GEMINI_API_KEY=your_api_key_here
```

Get your API key from: https://makersuite.google.com/app/apikey

### 3. Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

### 4. Build for Production

```bash
npm run build
```

## Deployment

### Cloudflare Pages

1. Push code to GitHub
2. Connect repo to Cloudflare Pages
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Add environment variable: `GEMINI_API_KEY`

## Usage

1. Enter product name and description
2. (Optional) Upload product images
3. Click "Generate Content"
4. Copy results from Selling Points / LinkedIn / Email tabs

## License

MIT
