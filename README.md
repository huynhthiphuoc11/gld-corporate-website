# GLD Corporate Website

A modern corporate website built with Next.js 14, TypeScript, and microCMS.

## Project Structure

```
gld-corporate-website/
├── src/
│   ├── app/                      # App Router
│   │   ├── (marketing)/          # Marketing layout group
│   │   ├── (legal)/              # Legal layout group
│   │   └── api/                  # API routes
│   ├── components/               # React components
│   ├── lib/                      # Utilities and configurations
│   ├── hooks/                    # Custom React hooks
│   ├── types/                    # TypeScript definitions
│   └── styles/                   # Global styles
├── public/                       # Static assets
├── docs/                         # Documentation
├── tests/                        # Tests
└── scripts/                      # Build scripts
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env.local
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

- Next.js 14 App Router
- TypeScript
- microCMS integration
- GSAP animations
- Responsive design
- SEO optimization

## Environment Variables

Create a `.env.local` file with the following variables:

```
MICROCMS_SERVICE_DOMAIN=your-service-domain
MICROCMS_API_KEY=your-api-key
```

## License

MIT

