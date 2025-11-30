# Cách Mạng Xã Hội (Social Revolution)

Một trò chơi thẻ chiến lược dựa trên web có tính giáo dục về các hệ thống kinh tế - xã hội trong lịch sử.

A web-based educational strategy card game about historical socio-economic systems.

## 📖 Documentation

**Project Documentation:** (Comprehensive project documentation available in Vietnamese)

- [**Tổng quan dự án (PDR)**](./docs/project-overview-pdr.md) - Product Development Requirements and educational goals
- [**Tổng quan codebase**](./docs/codebase-summary.md) - Complete codebase analysis and structure
- [**Tiêu chuẩn phát triển**](./docs/code-standards.md) - Development standards and best practices
- [**Kiến trúc hệ thống**](./docs/system-architecture.md) - Technical architecture and design patterns
- [**Lộ trình phát triển**](./docs/project-roadmap.md) - Development roadmap and future plans
- [**Hướng dẫn triển khai**](./docs/deployment-guide.md) - Deployment and maintenance guide

## 🎮 Game Overview

**Educational Concept:** A 5-chapter strategy card game teaching historical materialism and economic systems through interactive gameplay.

**Chapters:**
1. **Công xã nguyên thủy** (Primitive Communism)
2. **Chiếm hữu nô lệ** (Slave Ownership)
3. **Phong kiến** (Feudalism)
4. **Tư bản chủ nghĩa** (Capitalism)
5. **Cộng sản chủ nghĩa** (Communism)

**Core Mechanics:**
- Card-based story building with comic book interface
- Resource management: FoP, RoP, Contradiction, Success Rate
- Special effects and sequence bonuses
- Strategic card placement and adjacency bonuses

## 🛠 Tech Stack

- **Framework:** Next.js 16 with App Router
- **UI:** React 19 with TypeScript
- **Styling:** Tailwind CSS v4 with PostCSS
- **Architecture:** Modern React patterns with hooks
- **Performance:** Optimized for Core Web Vitals

## 🚀 Getting Started

**Development Server:**

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

**Build for Production:**

```bash
npm run build
npm start
```

## 📁 Project Structure

```
app/
├── page.tsx              # Chapter selection interface
├── game/                 # Main game application
│   ├── page.tsx          # Game interface
│   ├── components/       # UI components
│   └── levels/           # Game level data (1-5)
├── layout.tsx            # Root layout
└── globals.css           # Global styles & animations

docs/                     # Project documentation
├── project-overview-pdr.md
├── codebase-summary.md
├── code-standards.md
├── system-architecture.md
├── project-roadmap.md
└── deployment-guide.md
```

## 🎨 Features

- **Comic Book Aesthetic:** Retro visual design with halftone patterns
- **Responsive Design:** Mobile-optimized interface
- **Interactive Gameplay:** Real-time stat calculations and animations
- **Educational Content:** Historical accuracy with Vietnamese context
- **Modern UX:** Loading screens, animated calculations, tension phases

## 📚 Development

**Code Quality:**
- TypeScript strict mode enabled
- ESLint with Next.js configuration
- Tailwind CSS v4 utilities
- Component-based architecture

**Performance:**
- Next.js automatic optimizations
- Lazy loading and code splitting
- Image optimization
- Core Web Vitals monitoring

## 🚀 Deployment

**Recommended:** Vercel (automatic Next.js optimization)

**Alternative:** Static export, Docker, or any Node.js hosting

See [deployment guide](./docs/deployment-guide.md) for detailed instructions.

## 🤝 Contributing

1. Follow [code standards](./docs/code-standards.md)
2. Understand [system architecture](./docs/system-architecture.md)
3. Review [project requirements](./docs/project-overview-pdr.md)
4. Test educational gameplay mechanics

## 📄 License

Educational project for teaching historical materialism and economic systems.
