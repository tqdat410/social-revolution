# Product Development Requirements (PDR)
## Social Revolution (Cách Mạng Xã Hội) - Educational Strategy Card Game

---

## 1. Project Concept and Educational Goals

### 1.1 Vision Statement
"Social Revolution" is an innovative educational web-based strategy card game that teaches players about the historical evolution of economic systems and social formations through interactive gameplay. The game combines engaging comic book aesthetics with complex game mechanics to create an immersive learning experience about Marxist theory of historical materialism.

### 1.2 Educational Objectives
- **Primary Goal**: Teach the five stages of socio-economic development according to historical materialism
- **Learning Outcomes**:
  - Understand the relationship between forces of production (FoP) and relations of production (RoP)
  - Recognize how contradictions between FoP and RoP drive social change
  - Identify key technological and social developments in each historical era
  - Comprehend the concept of social revolution as a response to accumulated contradictions

### 1.3 Target Educational Context
- **Primary Audience**: High school and university students studying social sciences, economics, and political theory
- **Secondary Audience**: General public interested in understanding historical economic systems
- **Educational Setting**: Can be used in classroom environments or for self-directed learning
- **Language**: Vietnamese with English terminology for technical concepts

---

## 2. Core Game Mechanics and Features

### 2.1 Game Structure Overview
- **Format**: Web-based interactive card game
- **Chapters**: 5 distinct historical epochs (levels)
  1. Công xã nguyên thủy (Primitive Commune)
  2. Chiếm hữu nô lệ (Slave Ownership)
  3. Phong kiến (Feudalism)
  4. Tư bản chủ nghĩa (Capitalism)
  5. Cộng sản chủ nghĩa (Communism)
- **Playtime**: 15-30 minutes per chapter
- **Difficulty**: Progressive complexity across chapters

### 2.2 Core Gameplay Mechanics

#### 2.2.1 Card System
- **Card Types**: Historical events, technologies, social practices
- **Card Properties**:
  - **Effects**: Modify FoP, RoP, and Contradiction stats
  - **Special Conditions**: Trigger bonus/penalty effects
  - **Visual Design**: Comic book-style illustrations with Vietnamese descriptions
- **Spawn System**: Weighted random selection based on historical relevance

#### 2.2.2 Statistics System
- **Forces of Production (LLSX - Lực Lượng Sản Xuất)**: Represents productive capacity
- **Relations of Production (QHSX - Quan Hệ Sản Xuất)**: Represents social organization of labor
- **Contradiction (MT - Mâu thuẫn)**: Calculated as FoP - RoP
- **Success Rate**: Determines probability of successful social revolution

#### 2.2.3 Special Effects System
- **Conditional Bonuses**: Card sequences and combinations provide strategic advantages
- **Penalty System**: Wrong card orders and duplicates reduce success rate
- **Complex Calculations**: Tech sequences, adjacency bonuses, statistical averages
- **Examples**:
  - Tech evolution sequences (Stone → Stone 2.0 → Bronze → Iron)
  - Fire discovery impact on average FoP
  - Adjacency multipliers for cave painting and food sharing

#### 2.2.4 Game Progression
- **Round System**: Players place cards into chapter slots
- **Reroll Mechanics**: Limited opportunities to redraw cards
- **Win Condition**: Achieve sufficient contradiction level and success rate roll
- **Multiple Endings**: Different outcomes based on final statistics

### 2.3 User Interface Features
- **Comic Book Aesthetic**: Halftone backgrounds, bold outlines, speech bubbles
- **Interactive Elements**:
  - Flashlight hover effects on title screen
  - Smooth scrolling navigation between chapter pages
  - Animated calculation displays
  - Visual feedback for card placement
- **Responsive Design**: Mobile-friendly interface with touch interactions

---

## 3. Target Audience and Learning Objectives

### 3.1 Primary Demographics
- **Age Range**: 15-25 years old
- **Educational Background**: High school to early university
- **Interests**: Social sciences, history, economics, interactive learning
- **Technical Proficiency**: Comfortable with web-based applications and games

### 3.2 Learning Objectives by Chapter

#### Chapter 1: Primitive Commune
- **Focus**: Early human society, basic tools, cooperation
- **Key Concepts**: Communal ownership, simple production tools, social equality
- **Learning Outcome**: Understand origins of production forces and social relations

#### Chapter 2: Slave Ownership
- **Focus**: Agricultural development, social stratification
- **Key Concepts**: Private property, class division, surplus production
- **Learning Outcome**: Recognize emergence of contradiction between new production forces and slave relations

#### Chapter 3: Feudalism
- **Focus**: Agricultural technology, manorial system
- **Key Concepts**: Land ownership, serfdom, guild system
- **Learning Outcome**: Understand feudal production relations and their limitations

#### Chapter 4: Capitalism
- **Focus**: Industrial revolution, market economy
- **Key Concepts**: Wage labor, capital accumulation, commodity production
- **Learning Outcome**: Analyze capitalist contradictions and crisis tendencies

#### Chapter 5: Communism
- **Focus**: Socialist transition, collective ownership
- **Key Concepts**: Planned economy, workers' control, post-scarcity
- **Learning Outcome**: Comprehend theoretical resolution of contradictions

### 3.3 Educational Methodology
- **Constructivist Learning**: Players build understanding through gameplay decisions
- **Problem-Based Learning**: Strategic card placement teaches cause-and-effect relationships
- **Visual Learning**: Comic book aids retention of complex theoretical concepts
- **Immediate Feedback**: Real-time statistics display consequences of decisions

---

## 4. Technical Requirements and Constraints

### 4.1 Technology Stack
- **Frontend Framework**: Next.js 16 with App Router
- **UI Library**: React 19 with TypeScript
- **Styling**: Tailwind CSS v4 with custom utilities
- **State Management**: React useState (client-side only)
- **Asset Loading**: Dynamic imports and image preloading
- **Deployment**: Vercel-optimized static site generation

### 4.2 Performance Requirements
- **Load Time**: < 3 seconds for initial page load
- **Interactivity**: < 100ms response time for user actions
- **Memory Usage**: < 100MB RAM during gameplay
- **Bundle Size**: Optimized for mobile networks (< 2MB initial load)

### 4.3 Accessibility Requirements
- **WCAG 2.1 AA Compliance**: Color contrast, keyboard navigation, screen reader support
- **Mobile Optimization**: Responsive design for smartphones and tablets
- **Cross-Browser**: Support for Chrome, Firefox, Safari, Edge (latest versions)
- **Offline Capability**: Basic functionality without internet connection

### 4.4 Content Requirements
- **Accuracy**: Historical and theoretical concepts must be educationally sound
- **Localization**: Full Vietnamese language support with technical terms
- **Content Rating**: Appropriate for educational settings (no mature content)
- **Update Mechanism**: Easy addition of new chapters or card sets

### 4.5 Security and Privacy
- **Data Privacy**: No collection of personal user data
- **Content Security**: Protection against XSS and injection attacks
- **Asset Security**: Secure handling of external image resources
- **User Privacy**: No tracking or analytics beyond basic performance metrics

---

## 5. Success Metrics and User Experience Goals

### 5.1 Educational Effectiveness Metrics
- **Knowledge Retention**: 70%+ improvement in test scores on historical materialism concepts
- **Conceptual Understanding**: Players can explain FoP/RoP relationships after gameplay
- **Engagement**: 85%+ completion rate across all chapters
- **Learning Transfer**: Ability to apply concepts to real-world historical examples

### 5.2 User Experience Goals
- **Intuitiveness**: New players can understand rules within 2 minutes
- **Enjoyment**: 4.0+ user satisfaction rating (1-5 scale)
- **Replayability**: 60%+ of players return to attempt different strategies
- **Accessibility**: Usable by players with diverse technical backgrounds

### 5.3 Technical Performance Metrics
- **Uptime**: 99.5%+ availability for production deployment
- **Load Performance**: < 2 second page load times on 3G networks
- **Error Rate**: < 0.5% critical errors during gameplay
- **Browser Compatibility**: Works on 95%+ of modern browsers

### 5.4 Engagement Metrics
- **Session Duration**: Average 15-25 minutes per gameplay session
- **Chapter Completion**: 80%+ completion rate for each chapter
- **Return Visits**: 40%+ monthly return rate
- **Social Sharing**: 25%+ of players share achievements or insights

### 5.5 Learning Outcome Indicators
- **Before/After Assessment**: Measurable improvement in concept understanding
- **Strategic Gameplay**: Players demonstrate understanding of cause-effect relationships
- **Critical Thinking**: Players experiment with different card combinations
- **Concept Application**: Players can connect gameplay to real-world examples

---

## 6. Success Criteria and Quality Standards

### 6.1 Functional Requirements
- [x] Chapter selection with 5 distinct historical periods
- [x] Card placement and reroll mechanics
- [x] Real-time statistics calculation and display
- [x] Success/failure determination with random elements
- [x] Progress tracking and navigation between chapters

### 6.2 Non-Functional Requirements
- **Usability**: Intuitive interface with clear visual hierarchy
- **Reliability**: Consistent performance across devices and browsers
- **Maintainability**: Clean code structure with comprehensive documentation
- **Scalability**: Extensible architecture for additional chapters
- **Security**: Protection against common web vulnerabilities

### 6.3 Content Quality Standards
- **Historical Accuracy**: Events and concepts must reflect established historical understanding
- **Theoretical Soundness**: Marxist concepts presented accurately and accessibly
- **Visual Appeal**: Professional comic book art style with consistent theming
- **Language Quality**: Clear, concise Vietnamese with appropriate technical terminology
- **Cultural Sensitivity**: Respectful representation of historical contexts

---

## 7. Project Scope and Deliverables

### 7.1 Minimum Viable Product (MVP)
- **Core Game**: 5 chapters with complete gameplay mechanics
- **UI/UX**: Comic book interface with responsive design
- **Content**: Complete card sets and level data for all chapters
- **Documentation**: Technical documentation and user guides

### 7.2 Version 1.0 Features
- All MVP features plus:
- **Additional Content**: Extended card descriptions and historical context
- **Enhanced UI**: Improved animations and visual effects
- **Performance**: Optimized loading times and memory usage
- **Accessibility**: WCAG 2.1 AA compliance

### 7.3 Future Enhancements (Post-V1.0)
- **Multiplayer**: Competitive or cooperative gameplay modes
- **Mobile Apps**: Native iOS and Android applications
- **Teacher Tools**: Classroom management and progress tracking
- **Additional Languages**: Internationalization for wider audience
- **Expansion Packs**: New historical periods or alternative scenarios

---

## 8. Risk Assessment and Mitigation

### 8.1 Educational Risks
- **Risk**: Oversimplification of complex theoretical concepts
- **Mitigation**: Expert review of content and learning objectives
- **Risk**: Potential ideological bias in presentation
- **Mitigation**: Balanced approach focusing on historical analysis

### 8.2 Technical Risks
- **Risk**: Performance issues with complex game logic
- **Mitigation**: Regular performance testing and optimization
- **Risk**: Browser compatibility issues
- **Mitigation**: Comprehensive testing matrix and fallback implementations

### 8.3 User Experience Risks
- **Risk**: Steep learning curve for game mechanics
- **Mitigation**: Tutorial system and progressive difficulty
- **Risk**: Low engagement or completion rates
- **Mitigation**: User testing and iterative design improvements

---

This PDR establishes the foundation for developing "Social Revolution" as an effective and engaging educational tool that successfully combines interactive gameplay with serious learning objectives about historical materialism and socio-economic development.