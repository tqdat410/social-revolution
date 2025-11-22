// Types
export interface StoryPage {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  effects: PageEffect[]; // Các ảnh hưởng thông thường của card (luôn kích hoạt)
  specialText?: string; // Mô tả hiệu ứng đặc biệt (chỉ để hiển thị)
}

export interface PageEffect {
  type: "FoP" | "RoP" | "Contradiction"; // Loại ảnh hưởng
  operation: "+" | "-" | "*" | "/"; // Phép toán
  value: number; // Giá trị ảnh hưởng (2 thập phân)
  description?: string; // Mô tả hiệu ứng (optional)
}

export interface SpecialEffect {
  id: string;
  name: string;
  description: string;
  effect?: PageEffect; // Optional vì một số effect phức tạp hơn
  condition: EffectCondition;
  isPositive: boolean; // true = bonus, false = penalty
  affectsSuccessRate?: boolean;
  successRateChange?: number;
  customCalculation?: boolean; // Đánh dấu cần tính toán đặc biệt
}

export interface EffectCondition {
  type:
    | "set-sequence-ordered" // Có bộ card theo thứ tự cụ thể
    | "set-present" // Có bộ card (không cần thứ tự)
    | "duplicate-penalty" // Có card lặp lại (penalty)
    | "sequence-with-bonus" // Thưởng theo số card đúng thứ tự
    | "sequence" // Kiểm tra thứ tự (không cần liền kề)
    | "adjacent-cards" // Card kề nhau
    | "fire-average"; // Tính trung bình LLSX trước/sau lửa
  targetSetId?: string;
  requiredCards?: string[];
  correctOrder?: boolean; // true = đúng thứ tự (bonus), false = sai thứ tự (penalty)
  penaltyPerDuplicate?: number;
}

export interface CardSet {
  id: string;
  spawnRate: number; // Tỉ lệ % xuất hiện của bộ (0-100)
  cards: StoryPage[]; // Các card trong bộ
}

export interface ChapterSlot {
  position: number;
  isFixed: boolean;
  page: StoryPage | null;
}

export interface LevelMetadata {
  FoP: number; // Lực Lượng Sản Xuất khởi đầu
  RoP: number; // Quan Hệ Sản Xuất khởi đầu
  rounds: number; // Số vòng chơi
  minSuccessRate: number; // Tỉ lệ thành công khởi đầu (%)
  chapterNumber: number;
  chapterName: string;
  maxRerolls: number; // Số lần reroll tối đa cho cả ván
  minContradictionToWin: number; // Mâu thuẫn tối thiểu để kích hoạt "Cách Mạng Xã Hội"
}

export interface LevelData {
  levelNumber: number;
  metadata: LevelMetadata;
  cardSets: CardSet[]; // Các bộ card với tỉ lệ xuất hiện
  chapterSlots: ChapterSlot[];
  correctOrder: string[]; // IDs của pages theo đúng thứ tự
  specialEffects: SpecialEffect[]; // Hiệu ứng đặc biệt toàn cục
}

// Level data files are located in /levels directory
// Import specific level data from:
// - levels/level1.ts (LEVEL_1_DATA)
// - levels/level2.ts (LEVEL_2_DATA)
// etc.
