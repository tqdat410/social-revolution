# Deployment Guide

---

## Table of Contents
1. [Overview](#1-overview)
2. [Prerequisites](#2-prerequisites)
3. [Local Development Setup](#3-local-development-setup)
4. [Build Process](#4-build-process)
5. [Production Deployment](#5-production-deployment)
6. [Environment Configuration](#6-environment-configuration)
7. [Performance Optimization](#7-performance-optimization)
8. [Monitoring and Maintenance](#8-monitoring-and-maintenance)
9. [Troubleshooting](#9-troubleshooting)

---

## 1. Overview

This deployment guide provides comprehensive instructions for setting up, building, and deploying the "Social Revolution" educational game application. The project is built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

### 1.1 Deployment Targets
- **Primary**: Vercel (Recommended for Next.js applications)
- **Secondary**: Docker containers for self-hosted deployment
- **Development**: Local development environment

### 1.2 Deployment Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                        Development                             │
│  Local Machine → Next.js Dev Server → Browser                  │
├─────────────────────────────────────────────────────────────────┤
│                     Production Deployment                       │
│  Vercel Edge Network → Global CDN → Users                      │
├─────────────────────────────────────────────────────────────────┤
│                     Self-Hosted Options                        │
│  Docker Container → Web Server (Nginx) → Users                  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Prerequisites

### 2.1 Development Requirements
- **Node.js**: 18.x or higher
- **npm**: 8.x or higher
- **Git**: For version control
- **Code Editor**: VS Code (recommended)

### 2.2 Production Requirements
- **Vercel Account**: For cloud deployment (recommended)
- **Domain Name**: Optional for custom branding
- **SSL Certificate**: HTTPS (handled automatically by Vercel)
- **CI/CD Pipeline**: GitHub Actions (recommended)

### 2.3 System Requirements
```bash
# Minimum system requirements for local development
OS: Windows 10/11, macOS 10.14+, or Linux
RAM: 4GB minimum (8GB recommended)
Storage: 1GB available space
Network: Internet connection for npm packages and assets
```

---

## 3. Local Development Setup

### 3.1 Project Setup

#### 3.1.1 Clone Repository
```bash
# Clone the repository
git clone https://github.com/your-username/social-revolution.git
cd social-revolution

# Switch to the development branch
git checkout main
```

#### 3.1.2 Install Dependencies
```bash
# Install Node.js dependencies
npm install

# Install development dependencies
npm install --save-dev @types/node @types/react @types/react-dom

# Verify installation
npm list --depth=0
```

#### 3.1.3 Environment Configuration
```bash
# Create environment file
cp .env.example .env.local

# Edit environment variables
nano .env.local
```

```bash
# .env.local content
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_DEV_MODE=true
```

### 3.2 Development Server

#### 3.2.1 Start Development Server
```bash
# Start the development server
npm run dev

# Output should show:
# - ready started server on 0.0.0.0:3000, url: http://localhost:3000
# - compiled successfully
```

#### 3.2.2 Verify Development Environment
1. Open browser to `http://localhost:3000`
2. Verify all chapters load correctly
3. Test game mechanics
4. Check console for errors

#### 3.2.3 Development Tools
```bash
# TypeScript type checking
npx tsc --noEmit

# Lint code for issues
npm run lint

# Format code
npm run format

# Run tests (if implemented)
npm test
```

---

## 4. Build Process

### 4.1 Production Build

#### 4.1.1 Clean Build
```bash
# Clean previous builds
rm -rf .next/
rm -rf dist/
rm -rf out/

# Run production build
npm run build
```

#### 4.1.2 Verify Build
```bash
# Check build output
ls -la .next/

# Verify build size
du -sh .next/

# Test built application
npm start
```

#### 4.1.3 Build Optimization
```bash
# Analyze bundle size
npm run build:analyze

# Build with optimizations
NODE_OPTIONS='--max-old-space-size=4096' npm run build
```

### 4.2 Asset Optimization

#### 4.2.1 Image Optimization
```bash
# Install image optimization tools
npm install -g sharp cwebp

# Optimize images
find ./public/images -type f \( -name "*.jpg" -o -name "*.png" \) -exec cwebp -q 85 {} -o {}.webp \;

# Generate responsive sizes
for size in 320 640 1200; do
  find ./public/images -type f -name "*.webp" -exec convert {} -resize ${size}x -quality 85 {}_${size}w.webp \;
done
```

#### 4.2.2 Font Optimization
```bash
# Convert fonts to modern formats
# Use online tools or font converters to convert TTF to WOFF2
# Example: fontsquirrel.com webfont generator

# Update font references in CSS
# Replace .otf extensions with .woff2 for better compression
```

---

## 5. Production Deployment

### 5.1 Vercel Deployment (Recommended)

#### 5.1.1 Vercel Setup
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Link project to Vercel
vercel

# Deploy to production
vercel --prod
```

#### 5.1.2 Vercel Configuration
```json
// vercel.json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/next"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  },
  "functions": {
    "app/**/*.js": {
      "maxDuration": 30
    }
  },
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

#### 5.1.3 Environment Variables on Vercel
```bash
# Set environment variables on Vercel
vercel env add NODE_ENV production
vercel env add NEXT_PUBLIC_API_URL production
vercel env add NEXT_PUBLIC_CLOUDINARY_CLOUD production

# Preview deployment
vercel --prod
```

### 5.2 Docker Deployment

#### 5.2.1 Dockerfile
```dockerfile
# Use Node.js 18 Alpine base image
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable telemetry for build
ENV NEXT_TELEMETRY_DISABLED=1

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

CMD ["node", "server.js"]
```

#### 5.2.2 Docker Compose
```yaml
# docker-compose.yml
version: '3.8'

services:
  social-revolution:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXT_PUBLIC_API_URL=http://localhost:3000
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/"]
      interval: 30s
      timeout: 10s
      retries: 3
```

#### 5.2.3 Docker Build and Deploy
```bash
# Build Docker image
docker build -t social-revolution:latest .

# Run with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop and remove containers
docker-compose down
```

### 5.3 Static Export Deployment

#### 5.3.1 next.config.ts Configuration
```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
  },
  assetPrefix: process.env.NODE_ENV === 'production' ? '/social-revolution' : '',
};

export default nextConfig;
```

#### 5.3.2 Build for Static Export
```bash
# Build for static export
npm run build

# The build will create an 'out' directory
ls -la out/

# Serve with a simple web server
npx serve out -p 3000
```

---

## 6. Environment Configuration

### 6.1 Environment Variables

#### 6.1.1 Required Variables
```bash
# .env.production
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://your-domain.com
NEXT_PUBLIC_CLOUDINARY_CLOUD=your-cloudinary-cloud
NEXT_PUBLIC_CLOUDINARY_PRESET=auto_optimize

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_VERCEL_ANALYTICS=true
```

#### 6.1.2 Development Variables
```bash
# .env.development
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_DEV_MODE=true
NEXT_PUBLIC_DEBUG=true
```

#### 6.1.3 Local Variables (gitignored)
```bash
# .env.local (gitignored)
API_SECRET_KEY=your-secret-key
DATABASE_URL=your-database-url
REDIS_URL=your-redis-url
```

### 6.2 Configuration Files

#### 6.2.1 TypeScript Configuration
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts"
  ],
  "exclude": ["node_modules"]
}
```

#### 6.2.2 Tailwind CSS Configuration
```javascript
// tailwind.config.js
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'obelix': ['Obelix', 'Impact', sans-serif],
        'ccd': ['CCDigitalDelivery', 'Arial', sans-serif],
        'astro': ['AstounderSquaredBB', 'Arial', sans-serif],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'bounce-in': 'bounceIn 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounceIn: {
          '0%': { transform: 'scale(0.3)', opacity: '0' },
          '50%': { transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
```

---

## 7. Performance Optimization

### 7.1 Performance Optimization Techniques

#### 7.1.1 Bundle Optimization
```javascript
// next.config.ts optimization
const nextConfig = {
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['react', 'react-dom', 'next'],
  },
  images: {
    domains: ['res.cloudinary.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  compress: true,
  poweredByHeader: false,
  generateEtags: false,
  httpAgentOptions: {
    keepAlive: true,
  },
};
```

#### 7.1.2 Image Optimization
```javascript
// Optimized Image Component
export function OptimizedImage({ src, alt, width, height, className }: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse" />
      )}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={`transition-opacity duration-300 ${
          isLoading ? 'opacity-0' : 'opacity-100'
        } ${hasError ? 'hidden' : 'block'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => setHasError(true)}
        loading="lazy"
      />
      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <span className="text-gray-500 text-sm">Image not available</span>
        </div>
      )}
    </div>
  );
}
```

#### 7.1.3 Code Splitting
```javascript
// Dynamic component imports
const HeavyComponent = React.lazy(() => import('./components/HeavyComponent'));

function App() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <HeavyComponent />
    </React.Suspense>
  );
}
```

### 7.2 Caching Strategy

#### 7.2.1 Service Worker
```javascript
// public/sw.js
const CACHE_NAME = 'social-revolution-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/game',
  '/manifest.json',
  '/favicon.ico',
  '/font/obelix.woff2',
  '/font/ccdigitaldelivery.woff2',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request).then(response => {
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }
          const responseToCache = response.clone();
          caches.open(CACHE_NAME)
            .then(cache => cache.put(event.request, responseToCache));
          return response;
        });
      })
  );
});
```

#### 7.2.2 Cache Headers
```javascript
// Cache header configuration
const cacheHeaders = {
  'Cache-Control': 'public, max-age=31536000, immutable',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
};
```

---

## 8. Monitoring and Maintenance

### 8.1 Performance Monitoring

#### 8.1.1 Core Web Vitals
```javascript
// Track Core Web Vitals
export function trackWebVitals() {
  if (typeof window !== 'undefined') {
    // Largest Contentful Paint
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        console.log('LCP:', entry.startTime);
        // Send to analytics service
      });
    }).observe({ entryTypes: ['largest-contentful-paint'] });

    // First Input Delay
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        console.log('FID:', entry.processingStart - entry.startTime);
      });
    }).observe({ entryTypes: ['first-input'] });

    // Cumulative Layout Shift
    let clsValue = 0;
    new PerformanceObserver((entryList) => {
      const entries = entryList.getEntries();
      entries.forEach((entry) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
          console.log('CLS:', clsValue);
        }
      });
    }).observe({ entryTypes: ['layout-shift'] });
  }
}
```

#### 8.1.2 Error Tracking
```javascript
// Error tracking integration
class ErrorTracker {
  static init() {
    if (typeof window !== 'undefined') {
      window.addEventListener('error', (event) => {
        this.trackError(event.error, {
          filename: event.filename,
          lineno: event.lineno,
          colno: event.colno,
          stack: event.error?.stack,
        });
      });

      window.addEventListener('unhandledrejection', (event) => {
        this.trackError(event.reason, {
          type: 'unhandledrejection',
          promise: event.promise,
        });
      });
    }
  }

  static trackError(error: Error, context: any) {
    console.error('Application Error:', error, context);
    // Send to error tracking service
  }
}

// Initialize error tracking
ErrorTracker.init();
```

### 8.2 Automated Maintenance

#### 8.2.1 GitHub Actions CI/CD
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Run type checking
        run: npx tsc --noEmit

      - name: Run linting
        run: npm run lint

      - name: Build application
        run: npm run build

      - name: Run tests
        run: npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Deploy to Vercel
        uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

#### 8.2.2 Automated Health Checks
```javascript
// Health check endpoint
export default function healthCheck(req, res) {
  const health = {
    uptime: process.uptime(),
    timestamp: Date.now(),
    memory: process.memoryUsage(),
    environment: process.env.NODE_ENV,
    version: process.env.npm_package_version,
  };

  res.status(200).json(health);
}
```

---

## 9. Troubleshooting

### 9.1 Common Issues and Solutions

#### 9.1.1 Build Errors
```bash
# TypeScript errors
Solution: Run npx tsc --noEmit to check for type errors
Fix any type mismatches or missing imports

# Next.js build errors
Solution: Check for missing dependencies
Run npm install and npm run build

# Image optimization errors
Solution: Install missing image optimization dependencies
npm install sharp
```

#### 9.1.2 Runtime Errors
```bash
# Module not found errors
Solution: Check import paths and file names
Verify all files exist in the expected locations

# Font loading errors
Solution: Check font file paths and formats
Ensure fonts are in the public/font directory

# Memory errors during build
Solution: Increase Node.js memory limit
NODE_OPTIONS='--max-old-space-size=4096' npm run build
```

### 9.2 Performance Issues

#### 9.2.1 Slow Load Times
```javascript
// Diagnose slow load times
const performanceDiagnosis = {
  measureLoadTime: () => {
    if (typeof window !== 'undefined') {
      const navigation = performance.getEntriesByType('navigation')[0];
      const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
      console.log('Page load time:', loadTime, 'ms');
    }
  },

  analyzeBundleSize: () => {
    // Use bundle analyzer
    npm run build:analyze
  }
};
```

#### 9.2.2 Memory Issues
```bash
# Monitor memory usage
node --inspect index.js

# Use Chrome DevTools to analyze memory
# Navigate to chrome://inspect and connect to the Node.js process

# Optimize memory usage
# Reduce bundle size
# Implement lazy loading
# Use React.memo for expensive components
```

### 9.3 Deployment Issues

#### 9.3.1 Vercel Deployment Failures
```bash
# Check Vercel deployment logs
vercel logs

# Redeploy with debug mode
vercel --debug

# Check environment variables
vercel env ls

# Test build locally
npm run build
```

#### 9.3.2 Docker Deployment Issues
```bash
# Check Docker build logs
docker build --no-cache -t social-revolution:latest .

# Run container interactively
docker run -it social-revolution:latest sh

# Check container logs
docker logs <container-id>
```

---

This deployment guide provides comprehensive instructions for successfully deploying and maintaining the "Social Revolution" educational game application. Following these guidelines will ensure optimal performance, security, and user experience across different deployment environments.