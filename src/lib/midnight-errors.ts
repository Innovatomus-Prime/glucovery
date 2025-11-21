/**
 * Midnight Wallet Error Types
 */

export enum WalletErrorCode {
  NOT_INSTALLED = "WALLET_NOT_INSTALLED",
  WALLET_NOT_DETECTED = "WALLET_NOT_DETECTED",
  CONNECTION_REJECTED = "CONNECTION_REJECTED",
  CONNECTION_TIMEOUT = "CONNECTION_TIMEOUT",
  NETWORK_ERROR = "NETWORK_ERROR",
  INVALID_RESPONSE = "INVALID_RESPONSE",
  USER_REJECTED = "USER_REJECTED",
  INCOMPATIBLE_BROWSER = "INCOMPATIBLE_BROWSER",
  MOBILE_NOT_SUPPORTED = "MOBILE_NOT_SUPPORTED",
  WRONG_NETWORK = "WRONG_NETWORK",
  WALLET_LOCKED = "WALLET_LOCKED",
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

export class MidnightWalletError extends Error {
  code: WalletErrorCode;
  details?: any;

  constructor(code: WalletErrorCode, message: string, details?: any) {
    super(message);
    this.name = "MidnightWalletError";
    this.code = code;
    this.details = details;
  }
}

export const ERROR_MESSAGES: Record<WalletErrorCode, string> = {
  [WalletErrorCode.NOT_INSTALLED]:
    "Midnight wallet not found. Please install a Midnight-compatible wallet extension.",
  [WalletErrorCode.WALLET_NOT_DETECTED]:
    "Midnight wallet not detected. Please install Lace wallet to continue.",
  [WalletErrorCode.CONNECTION_REJECTED]:
    "Connection request was rejected. Please try again.",
  [WalletErrorCode.CONNECTION_TIMEOUT]:
    "Connection timed out. Please check your wallet and try again.",
  [WalletErrorCode.NETWORK_ERROR]:
    "Network error occurred. Please check your connection and try again.",
  [WalletErrorCode.INVALID_RESPONSE]:
    "Invalid response from wallet. Please try again.",
  [WalletErrorCode.USER_REJECTED]:
    "Transaction was rejected by user.",
  [WalletErrorCode.INCOMPATIBLE_BROWSER]:
    "Your browser doesn't support wallet extensions. Please use Chrome, Brave, or Edge.",
  [WalletErrorCode.MOBILE_NOT_SUPPORTED]:
    "Wallet extensions are not available on mobile. Please use a desktop browser.",
  [WalletErrorCode.WRONG_NETWORK]:
    "Wrong network detected. Please switch to Midnight Devnet in your wallet.",
  [WalletErrorCode.WALLET_LOCKED]:
    "Your wallet is locked. Please unlock your Lace wallet extension.",
  [WalletErrorCode.UNKNOWN_ERROR]:
    "An unknown error occurred. Please try again.",
};

export const ERROR_RECOVERY_ACTIONS: Record<WalletErrorCode, string> = {
  [WalletErrorCode.NOT_INSTALLED]: "Install Lace Wallet",
  [WalletErrorCode.WALLET_NOT_DETECTED]: "Install Wallet",
  [WalletErrorCode.CONNECTION_REJECTED]: "Retry Connection",
  [WalletErrorCode.CONNECTION_TIMEOUT]: "Try Again",
  [WalletErrorCode.NETWORK_ERROR]: "Check Connection",
  [WalletErrorCode.INVALID_RESPONSE]: "Try Again",
  [WalletErrorCode.USER_REJECTED]: "Try Again",
  [WalletErrorCode.INCOMPATIBLE_BROWSER]: "Switch Browser",
  [WalletErrorCode.MOBILE_NOT_SUPPORTED]: "Use Desktop",
  [WalletErrorCode.WRONG_NETWORK]: "Switch Network",
  [WalletErrorCode.WALLET_LOCKED]: "Unlock Wallet",
  [WalletErrorCode.UNKNOWN_ERROR]: "Try Again",
};
