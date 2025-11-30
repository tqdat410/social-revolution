/**
 * Level Progress Management
 * Handles localStorage operations for tracking which levels are unlocked
 */

const STORAGE_KEY = 'SOCIAL_REVOLUTION_PROGRESS';

export interface LevelProgress {
  unlockedLevels: number[];
}

/**
 * Get the current level progress from localStorage
 * @returns LevelProgress object with unlocked levels (defaults to [1])
 */
export function getLevelProgress(): LevelProgress {
  if (typeof window === 'undefined') {
    return { unlockedLevels: [1] };
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return { unlockedLevels: [1] };
    }

    const parsed = JSON.parse(stored) as LevelProgress;
    
    // Ensure at least level 1 is unlocked
    if (!parsed.unlockedLevels || parsed.unlockedLevels.length === 0) {
      return { unlockedLevels: [1] };
    }

    return parsed;
  } catch (error) {
    console.error('Error reading level progress:', error);
    return { unlockedLevels: [1] };
  }
}

/**
 * Save level progress to localStorage
 * @param progress LevelProgress object to save
 */
function saveLevelProgress(progress: LevelProgress): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error('Error saving level progress:', error);
  }
}

/**
 * Unlock a specific level
 * @param levelId The level ID to unlock (1-5)
 */
export function unlockLevel(levelId: number): void {
  const progress = getLevelProgress();
  
  if (!progress.unlockedLevels.includes(levelId)) {
    progress.unlockedLevels.push(levelId);
    progress.unlockedLevels.sort((a, b) => a - b);
    saveLevelProgress(progress);
  }
}

/**
 * Check if a level is unlocked
 * @param levelId The level ID to check (1-5)
 * @returns true if the level is unlocked, false otherwise
 */
export function isLevelUnlocked(levelId: number): boolean {
  const progress = getLevelProgress();
  return progress.unlockedLevels.includes(levelId);
}

/**
 * Reset all progress (useful for testing)
 */
export function resetProgress(): void {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error resetting progress:', error);
  }
}
