const STORAGE_KEY = "glucovery_wallet_prompt_dismissed";
const EXPIRY_DAYS = 7;

interface DismissState {
  dismissed: boolean;
  timestamp: number;
}

/**
 * Check if the user has dismissed the wallet install prompt
 */
export function getPromptDismissed(): boolean {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;

    const state: DismissState = JSON.parse(stored);
    const now = Date.now();
    const expiryTime = state.timestamp + EXPIRY_DAYS * 24 * 60 * 60 * 1000;

    // Check if expired
    if (now > expiryTime) {
      localStorage.removeItem(STORAGE_KEY);
      return false;
    }

    return state.dismissed;
  } catch (err) {
    console.error("Error reading prompt dismissed state:", err);
    return false;
  }
}

/**
 * Set the wallet install prompt dismissed state
 */
export function setPromptDismissed(dismissed: boolean): void {
  try {
    const state: DismissState = {
      dismissed,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Error setting prompt dismissed state:", err);
  }
}

/**
 * Clear the dismissed state (called when wallet connects)
 */
export function clearPromptDismissed(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error("Error clearing prompt dismissed state:", err);
  }
}
