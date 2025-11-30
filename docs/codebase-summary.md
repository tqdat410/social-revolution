# Codebase Summary

## Overview
The "Social Revolution" (Cách Mạng Xã Hội) is a web-based educational strategy card game built with Next.js 16 and React 19. The game teaches players about historical economic systems and social evolution through an interactive comic book-style interface.

## Directory Structure

### Root Level Files
```
/
├── app/                      # Next.js app directory
├── public/                   # Static assets (images, fonts)
├── .next/                   # Next.js build output
├── node_modules/            # Dependencies
├── docs/                    # Documentation
├── repomix-output.xml       # Codebase compaction
├── package.json            # Project dependencies and scripts
├── tsconfig.json           # TypeScript configuration
├── tailwind.config.mjs     # Tailwind CSS configuration
├── next.config.ts          # Next.js configuration
├── eslint.config.mjs       # ESLint configuration
└── README.md               # Project README
```

### Application Architecture (`app/`)
```
app/
├── page.tsx               # Home page with chapter selection
├── layout.tsx             # Root layout component
├── game/                  # Game application directory
│   ├── page.tsx           # Main game page component
│   ├── game.css           # Game-specific styles (80k+ tokens)
│   ├── levelData.ts       # Type definitions and interfaces
│   ├── components/        # Game UI components
│   │   ├── CalculationDisplay.tsx    # Score calculation UI
│   │   ├── InfoPopup.tsx             # Information modal
│   │   ├── LoadingScreen.tsx         # Loading animation
│   │   ├── Navigation.tsx            # Navigation component
│   │   ├── PageSelection.tsx         # Card selection UI
│   │   └── SelectedCardInfo.tsx     # Card details display
│   └── levels/            # Chapter-specific data
│       ├── level1.ts      # Primitive commune chapter
│       ├── level2.ts      # Slave ownership chapter
│       ├── level3.ts      # Feudalism chapter
│       ├── level4.ts      # Capitalism chapter
│       └── level5.ts      # Communism chapter
```

### Public Assets (`public/`)
```
public/
├── font/                  # Custom fonts (AstounderSquaredBB, CCDigitalDelivery, Dupree)
└── image/                 # Background and UI assets
    └── halftone.png      # Background texture
```

## Key Components and Responsibilities

### 1. Main Application (`app/page.tsx`)
- **Purpose**: Chapter selection and player name entry
- **Features**:
  - Comic book-style UI with flashlight hover effects
  - 5 historical era chapters (Primitive Commune to Communism)
  - Player validation and navigation to game
- **UI Patterns**: Grid layout, skewed panels, comic book aesthetics

### 2. Game Page (`app/game/page.tsx`)
- **Purpose**: Main game interface and game logic
- **Features**:
  - Three-panel layout (workspace, navigation, comic preview)
  - Card selection and placement mechanics
  - Complex scoring system with special effects
  - Dynamic statistics calculation
- **Game State**: Player stats, available cards, placed cards, round tracking

### 3. Level Data System (`app/game/levelData.ts`)
- **Purpose**: Type definitions and data structures
- **Key Interfaces**:
  - `StoryPage`: Card data with effects and images
  - `PageEffect`: Statistical effects (FoP, RoP, Contradiction)
  - `SpecialEffect`: Complex conditional effects
  - `CardSet`: Collections of cards with spawn rates
  - `LevelData`: Complete chapter configuration

### 4. Game Components
- **CalculationDisplay**: Animated score calculation with step-by-step breakdown
- **PageSelection**: Interactive card selection interface
- **Navigation**: Chapter page navigation with visual indicators
- **InfoPopup**: Modal with chapter information
- **LoadingScreen**: Preloading animation for game assets

## Data Flow and State Management

### 1. Game Initialization
1. Player selects chapter and enters name
2. Dynamic import of level data based on chapter selection
3. Preloading of all required images
4. Initialization of game state and random card selection

### 2. Game Loop
1. Player selects card from available options
2. Card is placed in designated slot
3. New cards generated (if available slots remain)
4. Round counter increments
5. Process repeats until all slots filled

### 3. Scoring Calculation
1. Base statistics applied (FoP, RoP, Contradiction, Success Rate)
2. Individual card effects applied sequentially
3. Special effects calculated (bonuses and penalties)
4. Final evaluation based on success rate
5. Random roll determines win/loss

## Game Logic Implementation Patterns

### 1. Card Effects System
- **Operations**: Addition, subtraction, multiplication, division
- **Target Stats**: FoP (Forces of Production), RoP (Relations of Production), Contradiction
- **Special Text**: Descriptive text for conditional effects

### 2. Special Effects System
- **Conditions**: Set presence, sequence order, adjacency, custom calculations
- **Types**: Bonuses (positive) and penalties (negative)
- **Examples**: Tech sequence bonuses, fire discovery, adjacency multipliers

### 3. Randomization Mechanics
- **Spawn Rates**: Weighted random selection from card sets
- **No Duplicates**: Ensures unique cards per game instance
- **Reroll System**: Limited number of card redraw opportunities

## Asset and Resource Management

### 1. Image Assets
- **Source**: Cloudinary CDN with optimized delivery
- **Format**: WebP with auto compression
- **Loading**: Preloading during initialization
- **Dimensions**: Consistent 600px width, variable height

### 2. Font Assets
- **Custom Fonts**: Obelix (display), CCDigitalDelivery (UI), AstounderSquaredBB (headers)
- **Loading**: Embedded via CSS @font-face
- **Usage**: Comic book aesthetic with uppercase, bold styling

### 3. Styling System
- **Framework**: Tailwind CSS v4 with custom utility classes
- **Theme**: Comic book style with halftone backgrounds, borders, shadows
- **Responsive**: Mobile-first design with breakpoints
- **Animations**: Smooth transitions, hover effects, loading states

## Technical Architecture

### 1. Next.js 16 Features
- **App Router**: Modern file-based routing system
- **Client Components**: Extensive use of React 19 client-side features
- **Dynamic Imports**: Lazy loading of level data
- **Suspense**: Loading states and error boundaries

### 2. TypeScript Implementation
- **Strict Mode**: Full type safety with strict compiler settings
- **Interfaces**: Comprehensive type definitions for all game data
- **Path Aliases**: `@/*` alias for root directory imports

### 3. Performance Optimizations
- **Image Optimization**: WebP format, lazy loading
- **Code Splitting**: Dynamic imports for level data
- **Bundle Analysis**: Monitored via repomix token counting
- **Caching**: Static asset caching strategies

## Development Patterns

### 1. Component Organization
- **Feature-based**: Components grouped by functionality
- **Reusable**: Shared UI components across chapters
- **Type-safe**: Full TypeScript integration

### 2. State Management
- **React useState**: Local component state
- **No Global State**: Simplified state management pattern
- **Immutable Updates**: Object spreading for state changes

### 3. Error Handling
- **Try-catch**: Error boundaries for async operations
- **Loading States**: User feedback during data loading
- **Validation**: Input validation for user interactions

This codebase represents a sophisticated educational game application with complex game mechanics, beautiful comic book aesthetics, and modern web architecture principles.