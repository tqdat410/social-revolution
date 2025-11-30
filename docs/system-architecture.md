# System Architecture Documentation

---

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Next.js 16 + React 19 Architecture Patterns](#2-nextjs-16--react-19-architecture-patterns)
3. [State Management and Data Flow](#3-state-management-and-data-flow)
4. [Component Hierarchy and Separation of Concerns](#4-component-hierarchy-and-separation-of-concerns)
5. [Performance Optimization Strategies](#5-performance-optimization-strategies)
6. [Build and Deployment Architecture](#6-build-and-deployment-architecture)
7. [Asset Management System](#7-asset-management-system)
8. [Security and Accessibility](#8-security-and-accessibility)

---

## 1. Architecture Overview

### 1.1 High-Level Architecture
The "Social Revolution" web application follows a **Client-Side Rendering (CSR)** architecture using Next.js 16 with the App Router pattern. The system is designed as a **Single-Page Application (SPA)** with sophisticated game logic, state management, and a comic book-inspired user interface.

### 1.2 Core Architectural Principles
- **Progressive Enhancement**: Core functionality works without JavaScript
- **Component-Based Architecture**: Reusable, type-safe React components
- **Immutable State Management**: Predictable state updates with React hooks
- **Performance-First**: Optimized for fast load times and smooth interactions
- **Accessibility**: WCAG 2.1 AA compliance with keyboard navigation

### 1.3 System Architecture Diagram
```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Browser                           │
├─────────────────────────────────────────────────────────────────┤
│  React 19 + Next.js 16 App Router                               │
│  ├─ App Router (Routing)                                        │
│  ├─ Client Components (Interactive UI)                        │
│  └─ React Hooks (State & Lifecycle)                             │
├─────────────────────────────────────────────────────────────────┤
│                      Game Logic Layer                          │
│  ├─ Game State Management (useState)                           │
│  ├─ Card System (Selection, Placement, Effects)                │
│  ├─ Scoring Engine (FoP, RoP, Contradiction)                   │
│  └─ Special Effects System (Conditional Logic)                 │
├─────────────────────────────────────────────────────────────────┤
│                     Data Layer                                 │
│  ├─ Level Data (Dynamic Imports)                               │
│  ├─ Type Definitions (TypeScript)                             │
│  ├─ Static Assets (Images, Fonts)                             │
│  └─ External APIs (Cloudinary Images)                          │
├─────────────────────────────────────────────────────────────────┤
│                 Infrastructure Layer                           │
│  ├─ Vercel Edge Network (CDN)                                  │
│  ├─ Next.js Runtime (Serverless Functions)                     │
│  ├─ Build System (Webpack, Babel)                              │
│  └─ Development Tools (ESLint, Prettier)                       │
└─────────────────────────────────────────────────────────────────┘
```

---

## 2. Next.js 16 + React 19 Architecture Patterns

### 2.1 App Router Implementation

#### 2.1.1 File Structure and Routing
```
app/
├── page.tsx                # Root page (/)
├── game/                   # Game application
│   ├── page.tsx           # Game page (/game)
│   ├── globals.css        # Global styles
│   └── layout.tsx         # Game layout
├── favicon.ico             # Site icon
└── layout.tsx             # Root layout
```

#### 2.1.2 Routing Configuration
```typescript
// Dynamic routing for game chapters
// Route: /game?name={playerName}&chapter={chapterId}
export default function GamePage() {
  const searchParams = useSearchParams();
  const playerName = searchParams.get("name") || "Player";
  const chapterId = parseInt(searchParams.get("chapter") || "1");

  // Dynamic level data loading
  const levelData = use(chapterId === 1
    ? import("./levels/level1").then(m => m.LEVEL_1_DATA)
    : import("./levels/level2").then(m => m.LEVEL_2_DATA)
  );

  return <GamePageContent playerName={playerName} levelData={levelData} />;
}
```

### 2.2 React 19 Advanced Features

#### 2.2.1 Concurrent Features
```typescript
// Using Suspense for loading states
export default function GamePage() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <GamePageContent />
    </Suspense>
  );
}

// Using use for promises
const levelData = use(
  import(`./levels/level${chapterId}.ts`).then(module => module.LEVEL_${chapterId}_DATA)
);
```

#### 2.2.2 Client Component Architecture
```typescript
"use client";

// All game components are client components for interactivity
export function GamePageContent() {
  const [gameState, setGameState] = useState<GameState>(initialState);

  // Client-side only logic
  useEffect(() => {
    // Game initialization logic
  }, []);

  return (
    <div className="game-container">
      {/* Interactive game UI */}
    </div>
  );
}
```

### 2.3 Data Fetching Patterns

#### 2.3.1 Dynamic Imports for Code Splitting
```typescript
// Level data is loaded dynamically to reduce bundle size
const loadLevelData = async (chapterId: number): Promise<LevelData> => {
  switch (chapterId) {
    case 1:
      const { LEVEL_1_DATA: level1 } = await import("./levels/level1");
      return level1;
    case 2:
      const { LEVEL_2_DATA: level2 } = await import("./levels/level2");
      return level2;
    // ... other chapters
    default:
      return (await import("./levels/level1")).LEVEL_1_DATA;
  }
};
```

#### 2.3.2 Image Preloading Strategy
```typescript
// Preload all images before game starts
const preloadImages = async (imageUrls: string[]): Promise<void> => {
  const promises = imageUrls.map(url => {
    return new Promise<void>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = reject;
      img.src = url;
    });
  });

  await Promise.all(promises);
};
```

---

## 3. State Management and Data Flow

### 3.1 State Management Architecture

#### 3.1.1 Hierarchical State Structure
```
GamePage (Root State)
├── Level Data (Static per chapter)
├── Game State (Dynamic)
│   ├── Available Cards (Array<StoryPage>)
│   ├── Placed Cards (Array<ChapterSlot>)
│   ├── Current Stats (FoP, RoP, Contradiction, SuccessRate)
│   ├── Round Management (currentRound, maxRounds)
│   └── UI State (selectedCard, isLoading, showCalculation)
└── Player State (playerName, chapterProgress)
```

#### 3.1.2 State Management Implementation
```typescript
// Centralized game state using useState
function useGameState(initialData: LevelData) {
  const [availablePages, setAvailablePages] = useState<StoryPage[]>([]);
  const [chapterSlots, setChapterSlots] = useState<ChapterSlot[]>([]);
  const [currentStats, setCurrentStats] = useState<GameStateStats>({
    FoP: initialData.metadata.FoP,
    RoP: initialData.metadata.RoP,
    Contradiction: initialData.metadata.FoP - initialData.metadata.RoP,
    SuccessRate: initialData.metadata.minSuccessRate,
  });
  const [gameState, setGameState] = useState<GameState>({
    round: 1,
    score: 0,
    gameCompleted: false,
    isCalculating: false,
  });

  // State update functions
  const placeCard = useCallback((position: number, card: StoryPage) => {
    setChapterSlots(prev =>
      prev.map(slot =>
        slot.position === position
          ? { ...slot, page: card }
          : slot
      )
    );
    setGameState(prev => ({ ...prev, round: prev.round + 1 }));
  }, []);

  return {
    availablePages,
    chapterSlots,
    currentStats,
    gameState,
    placeCard,
    setState: setGameState,
  };
}
```

### 3.2 Data Flow Patterns

#### 3.2.1 Unidirectional Data Flow
```
User Action → Event Handler → State Update → Re-render → UI Update
     ↑                                      ↓
Game Logic ← State ← Props ← Effects ← Callbacks
```

#### 3.2.2 Prop Drilling Prevention
```typescript
// Using React Context for deeply nested state
const GameContext = createContext<{
  gameState: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

function GameProvider({ children }: { children: React.ReactNode }) {
  const [gameState, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ gameState, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

// Usage in deeply nested components
const gameState = useContext(GameContext);
```

### 3.3 Complex State Updates

#### 3.3.1 Reducer Pattern for Complex Logic
```typescript
type GameAction =
  | { type: 'PLACE_CARD'; payload: { position: number; card: StoryPage } }
  | { type: 'CALCULATE_STATS'; payload: CalculationStep }
  | { type: 'GAME_COMPLETE'; payload: GameResult };

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'PLACE_CARD':
      return {
        ...state,
        chapterSlots: state.chapterSlots.map(slot =>
          slot.position === action.payload.position
            ? { ...slot, page: action.payload.card }
            : slot
        ),
        round: state.round + 1,
      };

    case 'CALCULATE_STATS':
      return calculateNewStats(state, action.payload);

    default:
      return state;
  }
}
```

#### 3.3.2 Async State Management
```typescript
// Using async/await with state updates
const handlePublish = async () => {
  setIsCalculating(true);

  try {
    // Process each card's effects
    for (let i = 0; i < chapterSlots.length; i++) {
      const slot = chapterSlots[i];
      if (!slot.page) continue;

      // Calculate effects
      const newStats = calculateCardEffects(currentStats, slot.page);
      setCurrentStats(newStats);

      // Animate each step
      await new Promise(resolve => setTimeout(resolve, 800));
    }

    // Apply special effects
    const finalStats = applySpecialEffects(currentStats, chapterSlots);
    setCurrentStats(finalStats);

  } finally {
    setIsCalculating(false);
  }
};
```

---

## 4. Component Hierarchy and Separation of Concerns

### 4.1 Component Architecture

#### 4.1.1 Hierarchical Component Structure
```
GamePage (Main Container)
├── Header (Game Title, Player Info)
├── Main Game Area
│   ├── Card Selection (Available Cards)
│   ├── Game Workspace (Card Placement)
│   └── Comic Preview (Chapter Slots)
├── Navigation (Page Navigation)
├── Modals (Info Popup, Loading Screen)
└── Footer (Game Controls)
```

#### 4.1.2 Component Separation Strategy
```typescript
// Presentation Components (Pure UI)
interface CardProps {
  card: StoryPage;
  isSelected?: boolean;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ card, isSelected, onClick }) => (
  <div className={`card ${isSelected ? 'selected' : ''}`} onClick={onClick}>
    {/* Card UI */}
  </div>
);

// Container Components (Logic + UI)
interface CardSelectionProps {
  availablePages: StoryPage[];
  selectedPage: StoryPage | null;
  onSelectPage: (card: StoryPage) => void;
}

const CardSelection: React.FC<CardSelectionProps> = ({
  availablePages,
  selectedPage,
  onSelectPage,
}) => {
  return (
    <div className="card-selection">
      {availablePages.map(card => (
        <Card
          key={card.id}
          card={card}
          isSelected={selectedPage?.id === card.id}
          onClick={() => onSelectPage(card)}
        />
      ))}
    </div>
  );
};
```

### 4.2 Custom Hooks Pattern

#### 4.2.1 Game Logic Hooks
```typescript
// Main game logic hook
function useGameLogic(initialData: LevelData) {
  const gameState = useGameState(initialData);
  const gameActions = useGameActions(gameState);

  return { ...gameState, ...gameActions };
}

// Card selection hook
function useCardSelection(
  availablePages: StoryPage[],
  onSelect: (card: StoryPage) => void
) {
  const [selectedCard, setSelectedCard] = useState<StoryPage | null>(null);

  const handleCardClick = useCallback((card: StoryPage) => {
    setSelectedCard(card);
    onSelect(card);
  }, [onSelect]);

  return { selectedCard, handleCardClick };
}
```

#### 4.2.2 UI State Hooks
```typescript
// Modal management hook
function useModal(initialState: boolean = false) {
  const [isOpen, setIsOpen] = useState(initialState);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen(prev => !prev), []);

  return { isOpen, open, close, toggle };
}

// Loading state hook
function useLoading(initialState: boolean = false) {
  const [isLoading, setIsLoading] = useState(initialState);

  const withLoading = useCallback(async (asyncFn: () => Promise<void>) => {
    setIsLoading(true);
    try {
      await asyncFn();
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { isLoading, withLoading };
}
```

### 4.3 Component Communication Patterns

#### 4.3.1 Props and Callbacks
```typescript
// Parent-to-child communication via props
interface GameWorkspaceProps {
  chapterSlots: ChapterSlot[];
  onCardPlacement: (position: number, card: StoryPage) => void;
  selectedCard: StoryPage | null;
}

// Child-to-parent via callbacks
const GameWorkspace: React.FC<GameWorkspaceProps> = ({
  chapterSlots,
  onCardPlacement,
  selectedCard,
}) => {
  const handleSlotClick = (position: number) => {
    if (selectedCard && canPlaceCard(selectedCard, position)) {
      onCardPlacement(position, selectedCard);
    }
  };
};
```

#### 4.3.2 Event System Pattern
```typescript
// Custom event system for complex interactions
function useGameEvent() {
  const listeners = useRef<Map<string, Set<Function>>>(new Map());

  const emit = useCallback((event: string, data: any) => {
    const eventListeners = listeners.current.get(event);
    if (eventListeners) {
      eventListeners.forEach(listener => listener(data));
    }
  }, []);

  const on = useCallback((event: string, callback: Function) => {
    if (!listeners.current.has(event)) {
      listeners.current.set(event, new Set());
    }
    listeners.current.get(event)!.add(callback);

    return () => {
      listeners.current.get(event)?.delete(callback);
    };
  }, []);

  return { emit, on };
}
```

---

## 5. Performance Optimization Strategies

### 5.1 Code Splitting and Lazy Loading

#### 5.1.1 Dynamic Component Loading
```typescript
// Lazy load heavy components
const HeavyCalculationDisplay = React.lazy(() =>
  import('./components/HeavyCalculationDisplay')
);

function GamePage() {
  return (
    <React.Suspense fallback={<LoadingSpinner />}>
      {isCalculating ? (
        <HeavyCalculationDisplay />
      ) : (
        <RegularGameView />
      )}
    </React.Suspense>
  );
}
```

#### 5.1.2 Route-based Code Splitting
```typescript
// Dynamic imports for level data based on route
const LEVEL_MODULES = {
  1: () => import('./levels/level1'),
  2: () => import('./levels/level2'),
  3: () => import('./levels/level3'),
  4: () => import('./levels/level4'),
  5: () => import('./levels/level5'),
};

async function loadLevelData(chapterId: number): Promise<LevelData> {
  const module = await LEVEL_MODULES[chapterId]();
  return module[`LEVEL_${chapterId}_DATA`];
}
```

### 5.2 Optimization Patterns

#### 5.2.1 React.memo and Optimization
```typescript
// Memoize expensive components
const ExpensiveCard = React.memo<ExpensiveCardProps>(({ card, effects }) => {
  // Expensive rendering logic
  return <CardComponent card={card} />;
}, (prevProps, nextProps) => {
  // Custom comparison logic
  return (
    prevProps.card.id === nextProps.card.id &&
    prevProps.card.effects.length === nextProps.card.effects.length
  );
});

// Use useMemo for expensive calculations
const cardEffects = useMemo(() => {
  return calculateAllEffects(availableCards, specialEffects);
}, [availableCards, specialEffects]);
```

#### 5.2.2 Virtualization for Large Lists
```typescript
// Virtualized scrolling for long card lists
import { FixedSizeList as List } from 'react-window';

const VirtualizedCardList: React.FC<{ cards: StoryPage[] }> = ({ cards }) => {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style}>
      <Card card={cards[index]} />
    </div>
  );

  return (
    <List
      height={400}
      itemCount={cards.length}
      itemSize={120}
      width="100%"
    >
      {Row}
    </List>
  );
};
```

### 5.3 Asset Optimization

#### 5.3.1 Image Optimization Strategy
```typescript
// Cloudinary image optimization
const getImageUrl = (imageId: string, width: number = 600): string => {
  return `https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_${width},q_auto:low,f_auto/v1764506121/${imageId}.webp`;
};

// Preload critical images
const preloadCriticalImages = (criticalImages: string[]): Promise<void[]> => {
  return Promise.all(
    criticalImages.map(url => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.src = url;
      });
    })
  );
};
```

#### 5.3.2 Font Loading Strategy
```typescript
// Font loading with proper fallbacks
const loadCustomFonts = async () => {
  const fontPromises = [
    new FontFace('Obelix', 'url(/font/Obelix.otf)').load(),
    new FontFace('CCDigitalDelivery', 'url(/font/CCDigitalDelivery.otf)').load(),
    new FontFace('AstounderSquaredBB', 'url(/font/AstounderSquaredBB.otf)').load(),
  ];

  await Promise.all(fontPromises);
  document.fonts.add(...fontPromises.map(p => p));
};
```

---

## 6. Build and Deployment Architecture

### 6.1 Next.js Build Configuration

#### 6.1.1 next.config.ts Optimization
```typescript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features for better performance
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['react', 'react-dom'],
    serverComponentsExternalPackages: [],
  },

  // Image optimization configuration
  images: {
    domains: ['res.cloudinary.com'],
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Webpack optimizations
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      };
    }
    return config;
  },

  // Compression configuration
  compress: true,

  // Environment-specific optimizations
  output: 'standalone',
};

export default nextConfig;
```

#### 6.1.2 TypeScript Configuration
```json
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

### 6.2 Deployment Architecture

#### 6.2.1 Vercel Deployment Strategy
```yaml
# vercel.json configuration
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
  "crons": [
    {
      "path": "/api/cleanup",
      "schedule": "0 2 * * *"
    }
  ]
}
```

#### 6.2.2 Environment Management
```bash
# Development environment
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000

# Production environment
NODE_ENV=production
NEXT_PUBLIC_API_URL=https://social-revolution.vercel.app

# Build optimization flags
NODE_OPTIONS="--max-old-space-size=4096"
```

### 6.3 CI/CD Pipeline

#### 6.3.1 GitHub Actions Configuration
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2

      - uses: actions/setup-node@v2
        with:
          node-version: '18'
          cache: 'npm'

      - run: npm ci

      - run: npm run build
        env:
          NODE_ENV: production

      - uses: actions/upload-artifact@v2
        with:
          name: build-artifacts
          path: .next/

      - name: Deploy to Vercel
        uses: vercel/action@v1
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

---

## 7. Asset Management System

### 7.1 Asset Organization

#### 7.1.1 Asset Directory Structure
```
public/
├── font/                          # Custom fonts
│   ├── Obelix.otf                # Display font
│   ├── CCDigitalDelivery.otf     # UI font
│   └── AstounderSquaredBB.otf    # Header font
├── image/                         # Images and graphics
│   ├── halftone.png              # Background texture
│   ├── backgrounds/              # Background assets
│   └── icons/                    # UI icons
├── assets/                        # Other static assets
│   ├── audio/                    # Sound effects
│   └── data/                     # Static data files
```

#### 7.1.2 Asset Loading Strategy
```typescript
// Asset preloading system
class AssetLoader {
  private loadedAssets = new Set<string>();

  async preloadImages(urls: string[]): Promise<void> {
    const promises = urls.map(url => this.loadImage(url));
    await Promise.all(promises);
  }

  private loadImage(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.loadedAssets.has(url)) {
        resolve();
        return;
      }

      const img = new Image();
      img.onload = () => {
        this.loadedAssets.add(url);
        resolve();
      };
      img.onerror = reject;
      img.src = url;
    });
  }
}
```

### 7.2 Image Optimization

#### 7.2.1 Cloudinary Integration
```typescript
// Optimized image URL generation
const getImageUrl = (
  imageId: string,
  options: {
    width?: number;
    height?: number;
    quality?: 'auto' | 'low' | 'good' | 'best';
    format?: 'webp' | 'avif' | 'jpg';
  } = {}
): string => {
  const { width = 600, quality = 'auto', format = 'webp' } = options;

  return `https://res.cloudinary.com/do6szo7zy/image/upload/c_scale,w_${width},q_${quality},f_${format}/v1764506121/${imageId}.webp`;
};

// Responsive image components
export function OptimizedImage({ imageId, alt, className }: {
  imageId: string;
  alt: string;
  className?: string;
}) {
  const imageUrl = getImageUrl(imageId, { width: 600 });
  const smallUrl = getImageUrl(imageId, { width: 320 });

  return (
    <picture>
      <source srcSet={smallUrl} media="(max-width: 640px)" />
      <img
        src={imageUrl}
        alt={alt}
        className={className}
        loading="lazy"
      />
    </picture>
  );
}
```

---

## 8. Security and Accessibility

### 8.1 Security Implementation

#### 8.1.1 Content Security Policy
```typescript
// Security headers configuration
const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: `
      default-src 'self';
      script-src 'self' 'unsafe-eval' 'unsafe-inline';
      style-src 'self' 'unsafe-inline';
      img-src 'self' res.cloudinary.com data:;
      font-src 'self' data:;
      connect-src 'self';
    `.replace(/\n/g, '').trim(),
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
];
```

#### 8.1.2 Input Validation
```typescript
// Comprehensive input validation
class GameValidator {
  static validatePlayerName(name: string): boolean {
    return /^[A-Za-zÀ-ỹ\s]{2,20}$/.test(name.trim());
  }

  static validateCardPlacement(
    slot: ChapterSlot,
    card: StoryPage
  ): ValidationResult {
    if (slot.isFixed) {
      return { valid: false, error: "Cannot place card in fixed slot" };
    }

    if (slot.page !== null) {
      return { valid: false, error: "Slot is already occupied" };
    }

    return { valid: true };
  }
}
```

### 8.2 Accessibility Implementation

#### 8.2.1 WCAG 2.1 AA Compliance
```typescript
// ARIA labels and roles
interface AccessibleCardProps {
  card: StoryPage;
  isSelected?: boolean;
  onSelect: () => void;
}

const AccessibleCard: React.FC<AccessibleCardProps> = ({
  card,
  isSelected,
  onSelect,
}) => (
  <button
    role="button"
    aria-label={`Select card: ${card.name}`}
    aria-pressed={isSelected}
    onClick={onSelect}
    className={`
      card-container
      focus:outline-none focus:ring-4 focus:ring-yellow-400
      focus:ring-offset-2 focus:ring-offset-white
      ${isSelected ? 'ring-4 ring-yellow-400' : ''}
    `}
  >
    <img
      src={card.imageUrl}
      alt={card.description}
      className="card-image"
      loading="lazy"
    />
    <span className="sr-only">{card.name}</span>
  </button>
);
```

#### 8.2.2 Keyboard Navigation
```typescript
// Keyboard event handling
function useKeyboardNavigation(
  items: StoryPage[],
  onSelect: (item: StoryPage) => void
) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        setSelectedIndex(prev => (prev + 1) % items.length);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
        setSelectedIndex(prev => (prev - 1 + items.length) % items.length);
        break;
      case 'Enter':
      case ' ':
        onSelect(items[selectedIndex]);
        break;
      case 'Escape':
        setSelectedIndex(-1);
        break;
    }
  }, [items, selectedIndex, onSelect]);

  return { selectedIndex, handleKeyDown };
}
```

---

This system architecture documentation provides a comprehensive overview of the technical implementation and design decisions behind the "Social Revolution" educational game. The architecture is optimized for performance, maintainability, and scalability while delivering an engaging educational experience.