# Code Standards and Development Guidelines

---

## Table of Contents
1. [TypeScript Patterns and Conventions](#1-typescript-patterns-and-conventions)
2. [React Component Organization](#2-react-component-organization)
3. [Tailwind CSS v4 Utility Patterns](#3-tailwind-css-v4-utility-patterns)
4. [File Naming and Directory Structure](#4-file-naming-and-directory-structure)
5. [Code Quality and Best Practices](#5-code-quality-and-best-practices)
6. [Error Handling and State Management](#6-error-handling-and-state-management)
7. [Performance Optimization](#7-performance-optimization)
8. [Testing and Validation](#8-testing-and-validation)

---

## 1. TypeScript Patterns and Conventions

### 1.1 TypeScript Configuration
- **Strict Mode**: Enable all strict type checking options
- **Target**: ES2017 for modern browser compatibility
- **Module Resolution**: Bundler for optimal Next.js performance
- **Path Aliases**: Use `@/*` alias for root directory imports

### 1.2 Type Definition Standards

#### 1.2.1 Interface Naming
```typescript
// Use PascalCase for interfaces
export interface StoryPage {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  effects: PageEffect[];
  specialText?: string;
}

// Use PascalCase for type aliases
export type CardEffectType = "FoP" | "RoP" | "Contradiction";
export type OperationType = "+" | "-" | "*" | "/";
```

#### 1.2.2 Optional Properties
```typescript
// Use optional chaining for nullable properties
interface GameState {
  selectedCard: StoryPage | null;
  currentStats: {
    FoP: number;
    RoP: number;
    Contradiction: number;
    SuccessRate: number;
  } | null;
}
```

#### 1.2.3 Generic Types
```typescript
// Use descriptive generic names
interface GameData<T> {
  levelNumber: number;
  metadata: LevelMetadata;
  content: T[];
}

// Example usage with specific typing
const levelData: GameData<CardSet> = loadLevelData();
```

### 1.3 Function and Method Standards

#### 1.3.1 Function Declaration
```typescript
// Use arrow functions for components and callbacks
const handleCardSelect = (card: StoryPage): void => {
  setSelectedCard(card);
};

// Use function declarations for pure functions
function calculateStats(
  initialFoP: number,
  initialRoP: number,
  effects: PageEffect[]
): { FoP: number; RoP: number; Contradiction: number } {
  // Implementation
}
```

#### 1.3.2 Type Guards
```typescript
// Use type guards for runtime type checking
function isStoryPage(obj: unknown): obj is StoryPage {
  return (
    obj !== null &&
    typeof obj === "object" &&
    "id" in obj &&
    "name" in obj
  );
}
```

### 1.4 Error Handling in TypeScript
```typescript
// Use typed errors with specific error types
class GameValidationError extends Error {
  constructor(message: string, public field: string) {
    super(message);
    this.name = "GameValidationError";
  }
}

// Use proper typing for async operations
async function loadLevelData(chapterId: number): Promise<LevelData> {
  try {
    const data = await import(`./levels/level${chapterId}.ts`);
    return data.LEVEL_${chapterId}_DATA;
  } catch (error) {
    throw new GameValidationError(
      `Failed to load level ${chapterId}`,
      "levelData"
    );
  }
}
```

---

## 2. React Component Organization

### 2.1 Component Structure Standards

#### 2.1.1 Component File Organization
```
components/
├── Game/
│   ├── GameBoard.tsx          # Main game container
│   ├── CardSelection.tsx       # Card selection interface
│   └── ScoreDisplay.tsx       # Score calculation UI
├── UI/
│   ├── Modal.tsx              # Reusable modal component
│   ├── Button.tsx             # Styled button component
│   └── LoadingSpinner.tsx     # Loading animation
└── Layout/
    ├── Header.tsx              # Page header
    ├── Navigation.tsx         # Navigation components
    └── Footer.tsx              # Page footer
```

#### 2.1.2 Component Naming Conventions
```typescript
// Use PascalCase for component files and names
// Group related components in subdirectories

// Good: components/Navigation/PageSelection.tsx
// Good: components/UI/InfoPopup.tsx
// Bad: components/page-selection.tsx
// Bad: components/info_popup.tsx
```

### 2.2 Component Architecture Patterns

#### 2.2.1 Functional Components with Hooks
```typescript
// Use function components with TypeScript
interface CardSelectionProps {
  availablePages: StoryPage[];
  selectedPage: StoryPage | null;
  onSelect: (card: StoryPage) => void;
}

const CardSelection: React.FC<CardSelectionProps> = ({
  availablePages,
  selectedPage,
  onSelect,
}) => {
  // Component implementation
  return (
    <div className="card-selection">
      {/* JSX content */}
    </div>
  );
};
```

#### 2.2.2 Custom Hooks Pattern
```typescript
// Extract complex logic into custom hooks
function useGameState(initialData: LevelData) {
  const [gameState, setGameState] = useState<GameState>({
    availablePages: [],
    placedCards: [],
    currentStats: initialData.metadata,
    round: 1,
  });

  const placeCard = (card: StoryPage, position: number): void => {
    // Logic for placing card
  };

  return {
    gameState,
    placeCard,
    resetGame: () => setGameState(initialGameState),
  };
}

// Usage in components
const { gameState, placeCard } = useGameState(levelData);
```

### 2.3 Component Best Practices

#### 2.3.1 Props Interface Definition
```typescript
// Always define props interfaces
interface GamePageProps {
  playerName: string;
  chapterId: number;
  onGameComplete: (result: GameResult) => void;
}

// Use type unions for complex prop types
type NavigationTarget = "home" | "game" | "settings" | "about";

interface NavigationButtonProps {
  target: NavigationTarget;
  children: React.ReactNode;
  disabled?: boolean;
}
```

#### 2.3.2 Component Styling with Tailwind
```typescript
// Use consistent Tailwind class ordering
const GameCard: React.FC<GameCardProps> = ({ card, onClick }) => (
  <div
    className={`
      relative w-full h-64 rounded-lg border-2 border-black
      bg-white shadow-lg transform transition-all duration-200
      hover:scale-105 hover:shadow-xl cursor-pointer
      flex flex-col items-center justify-center p-4
      ${isSelected ? 'ring-4 ring-yellow-400' : ''}
    `}
    onClick={onClick}
  >
    {/* Card content */}
  </div>
);
```

---

## 3. Tailwind CSS v4 Utility Patterns

### 3.1 Styling Architecture

#### 3.1.1 Theme Consistency
```typescript
// Use consistent color scheme throughout
const colorPalette = {
  primary: 'bg-yellow-400 border-black',
  secondary: 'bg-white border-gray-300',
  accent: 'bg-red-600 text-white',
  text: 'text-black',
  background: 'bg-[url("/image/halftone.png")]',
};
```

#### 3.1.2 Responsive Design Patterns
```typescript
// Mobile-first approach with responsive breakpoints
<div className={`
  w-full max-w-4xl mx-auto
  p-4 md:p-6 lg:p-8
  sm:text-base md:text-lg lg:text-xl
  flex flex-col md:flex-row
`}>
  {/* Responsive content */}
</div>
```

### 3.2 Comic Book UI Styling

#### 3.2.1 Panel Design Patterns
```typescript
// Comic book panel styling
const ComicPanel: React.FC<ComicPanelProps> = ({ children, className = "" }) => (
  <div className={`
    relative p-6 m-4
    bg-white border-4 border-black
    shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
    transform transition-all duration-200
    hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]
    ${className}
  `}>
    {children}
  </div>
);
```

#### 3.2.2 Typography Patterns
```typescript
// Comic book typography system
const Title: React.FC<{ text: string }> = ({ text }) => (
  <h1
    style={{ fontFamily: "Obelix" }}
    className="text-4xl md:text-6xl font-bold text-center uppercase leading-tight"
  >
    {text}
  </h1>
);

const Subtitle: React.FC<{ text: string }> = ({ text }) => (
  <h2
    style={{ fontFamily: "CCDigitalDelivery" }}
    className="text-xl md:text-2xl font-bold uppercase text-center"
  >
    {text}
  </h2>
);
```

### 3.3 Animation and Interaction Patterns

#### 3.3.1 Hover Effects
```typescript
// Interactive hover states
const InteractiveButton: React.FC = () => (
  <button className={`
    px-6 py-3 border-3 border-black
    bg-yellow-400 font-bold uppercase
    transition-all duration-200
    hover:bg-yellow-300 hover:scale-105
    active:scale-95 active:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]
    hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]
  `}>
    Click Me
  </button>
);
```

#### 3.3.2 Loading States
```typescript
// Loading spinner animation
const LoadingSpinner: React.FC = () => (
  <div className="animate-spin rounded-full h-16 w-16 border-4 border-black border-t-transparent mx-auto" />
);

// Skeleton loading state
const SkeletonCard: React.FC = () => (
  <div className="w-full h-64 bg-gray-200 border-2 border-dashed border-gray-400 animate-pulse" />
);
```

---

## 4. File Naming and Directory Structure

### 4.1 Directory Organization Standards

#### 4.1.1 Project Structure
```
social-revolution/
├── app/                          # Next.js App Router
│   ├── api/                      # API routes (if any)
│   ├── auth/                     # Authentication components
│   ├── game/                     # Game application
│   │   ├── components/           # Game UI components
│   │   ├── levels/               # Chapter data
│   │   ├── hooks/                # Custom hooks
│   │   ├── types/                # Type definitions
│   │   ├── utils/                # Utility functions
│   │   └── styles/               # Game-specific styles
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Home page
│   └── globals.css               # Global styles
├── components/                   # Reusable components
├── lib/                          # Utility libraries
├── public/                       # Static assets
├── styles/                       # Global styles
└── docs/                         # Documentation
```

### 4.2 File Naming Conventions

#### 4.2.1 Component Files
```typescript
// Use PascalCase for component files
// Prefix with feature/section name
GamePage.tsx              // Main game page
CardSelection.tsx         // Card selection component
CalculationDisplay.tsx    // Score display component
Navigation.tsx           // Navigation component
InfoPopup.tsx            // Information modal
```

#### 4.2.2 Data and Type Files
```typescript
// Use descriptive names for data files
levelData.ts             // Type definitions and interfaces
level1.ts                // Chapter 1 data
level2.ts                // Chapter 2 data
cardTypes.ts             // Card-related types
gameTypes.ts             // General game types
```

#### 4.2.3 Utility and Hook Files
```typescript
// Use descriptive names for utilities
useGameLogic.ts         # Main game logic hook
useCardSelection.ts     # Card selection hook
useStatsCalculation.ts # Stats calculation hook
calculations.ts         # Pure calculation functions
validators.ts           # Input validation utilities
```

### 4.3 Import and Export Standards

#### 4.3.1 Import Organization
```typescript
// Group imports by type
import React, { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { StoryPage, PageEffect, LevelData } from "./levelData";
import { useGameLogic } from "../hooks/useGameLogic";
import { ComicPanel } from "../components/UI/ComicPanel";
import { calculateSuccessRate } from "../utils/calculations";
```

#### 4.3.2 Export Patterns
```typescript
// Use named exports for components and utilities
export const GamePage: React.FC<GamePageProps> = ({ playerName, chapterId }) => {
  // Implementation
};

export const useGameState = (initialData: LevelData) => {
  // Implementation
};

export default function Home() {
  // Implementation
}
```

---

## 5. Code Quality and Best Practices

### 5.1 General Coding Standards

#### 5.1.1 Code Formatting
```typescript
// Use consistent indentation (2 spaces)
const calculateStats = (
  initialFoP: number,
  initialRoP: number,
  effects: PageEffect[]
): { FoP: number; RoP: number; Contradiction: number } => {
  let currentFoP = initialFoP;
  let currentRoP = initialRoP;

  for (const effect of effects) {
    switch (effect.operation) {
      case "+":
        currentFoP += effect.value;
        break;
      case "-":
        currentFoP -= effect.value;
        break;
      // ... other cases
    }
  }

  return {
    FoP: currentFoP,
    RoP: currentRoP,
    Contradiction: currentFoP - currentRoP,
  };
};
```

#### 5.1.2 Variable and Function Naming
```typescript
// Use descriptive names in English
// Avoid abbreviations unless commonly understood
const selectedCard = useRef<StoryPage | null>(null);
const availableCards = useState<StoryPage[]>([]);
const handleCardSelect = useCallback((card: StoryPage) => {
  setSelectedCard(card);
}, []);

// Use meaningful variable names
const maximumSuccessRate = 100;
const minimumContradictionThreshold = 40.0;
const cardSpawnRate = 0.4; // 40% chance
```

### 5.2 React Best Practices

#### 5.2.1 Hook Usage Patterns
```typescript
// Use hooks in consistent order
function GameComponent() {
  // 1. State and refs
  const [gameState, setGameState] = useState<GameState>(initialState);
  const gameRef = useRef<HTMLDivElement>(null);

  // 2. Effects
  useEffect(() => {
    // Setup and cleanup
  }, []);

  useEffect(() => {
    // Game logic effects
  }, [gameState]);

  // 3. Callbacks
  const handleCardSelect = useCallback((card: StoryPage) => {
    // Handler logic
  }, []);

  // 4. JSX
  return <div ref={gameRef}>{/* Component content */}</div>;
}
```

#### 5.2.2 Performance Optimization
```typescript
// Use useCallback and useMemo for expensive operations
const filteredCards = useMemo(() => {
  return availableCards.filter(card =>
    card.effects.some(effect => effect.type === "FoP")
  );
}, [availableCards]);

const handleCardClick = useCallback((cardId: string) => {
  setGameState(prev => ({
    ...prev,
    selectedCard: prev.availableCards.find(c => c.id === cardId) || null,
  }));
}, [setGameState, availableCards]);
```

### 5.3 Error Handling Patterns

#### 5.3.1 Component Error Boundaries
```typescript
interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Game Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Something went wrong</h2>
          <button onClick={() => window.location.reload()}>
            Refresh the game
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
```

#### 5.3.2 Input Validation
```typescript
// Validate user input and API responses
function validatePlayerName(name: string): boolean {
  return name.length >= 2 && name.length <= 20;
}

function validateCardPlacement(
  slot: ChapterSlot,
  card: StoryPage
): boolean {
  return !slot.isFixed && !slot.page;
}
```

---

## 6. Error Handling and State Management

### 6.1 State Management Patterns

#### 6.1.1 Local State Management
```typescript
// Use React hooks for component-level state
function useGameLogic(initialData: LevelData) {
  const [gameState, setGameState] = useState<GameState>({
    availablePages: [],
    placedCards: [],
    currentStats: initialData.metadata,
    round: 1,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return { gameState, loading, error, setState: setGameState };
}
```

#### 6.1.2 Complex State Updates
```typescript
// Use functional updates for complex state changes
const handleCardPlacement = (position: number, card: StoryPage) => {
  setGameState(prev => {
    const newSlots = prev.placedCards.map(slot =>
      slot.position === position
        ? { ...slot, page: card }
        : slot
    );

    return {
      ...prev,
      placedCards: newSlots,
      round: prev.round + 1,
    };
  });
};
```

### 6.2 Error Boundaries and Recovery

#### 6.2.1 API Error Handling
```typescript
async function loadLevelData(chapterId: number): Promise<LevelData> {
  try {
    setLoading(true);
    const data = await import(`./levels/level${chapterId}.ts`);
    return data.LEVEL_${chapterId}_DATA;
  } catch (error) {
    const errorMessage = error instanceof Error
      ? error.message
      : "Failed to load level data";

    setError(errorMessage);
    throw new Error(`Level loading failed: ${errorMessage}`);
  } finally {
    setLoading(false);
  }
}
```

---

## 7. Performance Optimization

### 7.1 Component Optimization

#### 7.1.1 React.memo Usage
```typescript
const Card = React.memo<CardProps>(({ card, isSelected, onClick }) => {
  return (
    <div
      className={`card ${isSelected ? 'selected' : ''}`}
      onClick={() => onClick(card)}
    >
      {/* Card content */}
    </div>
  );
}, (prevProps, nextProps) => {
  return prevProps.card.id === nextProps.card.id &&
         prevProps.isSelected === nextProps.isSelected;
});
```

#### 7.1.2 Lazy Loading Components
```typescript
const LoadingScreen = React.lazy(() => import('./components/LoadingScreen'));

function GamePage() {
  return (
    <React.Suspense fallback={<div>Loading...</div>}>
      <GamePageContent />
    </React.Suspense>
  );
}
```

### 7.2 Asset Optimization

#### 7.2.1 Image Optimization
```typescript
// Use Next.js Image component when available
import Image from 'next/image';

function GameCard({ imageUrl, alt }: { imageUrl: string; alt: string }) {
  return (
    <Image
      src={imageUrl}
      alt={alt}
      width={600}
      height={400}
      className="rounded-lg"
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
    />
  );
}
```

#### 7.2.2 Code Splitting
```typescript
// Dynamic imports for heavy components
const HeavyCalculation = React.lazy(() =>
  import('./components/HeavyCalculation')
);
```

---

## 8. Testing and Validation

### 8.1 Component Testing Standards

#### 8.1.1 Unit Testing Structure
```typescript
// Example test structure
describe('GameComponent', () => {
  it('should render correctly with initial state', () => {
    render(<GameComponent initialData={mockLevelData} />);
    expect(screen.getByText('Select a Card')).toBeInTheDocument();
  });

  it('should handle card selection', () => {
    const mockOnSelect = jest.fn();
    render(<GameCard card={mockCard} onSelect={mockOnSelect} />);
    fireEvent.click(screen.getByRole('button'));
    expect(mockOnSelect).toHaveBeenCalledWith(mockCard);
  });
});
```

### 8.2 Type Safety

#### 8.2.1 Runtime Type Checking
```typescript
function isLevelData(obj: unknown): obj is LevelData {
  return (
    obj !== null &&
    typeof obj === "object" &&
    "levelNumber" in obj &&
    "metadata" in obj &&
    "cardSets" in obj
  );
}
```

---

These code standards ensure maintainability, consistency, and performance across the "Social Revolution" educational game project. Following these guidelines will help maintain code quality as the project grows and evolves.