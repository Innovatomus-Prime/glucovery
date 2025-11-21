# Glucovery

A privacy-first glucose monitoring and rewards platform built on the Midnight blockchain network. Glucovery enables users to securely track their continuous glucose monitoring (CGM) data while earning cryptocurrency rewards for maintaining healthy glucose levels.

# License
**Glucovery** is released under the **GNU Affero General Public License v3.0 (AGPL-3.0)**.

Copyright © 2026 Glucovery Team and contributors

This program is free software: you can redistribute it and/or modify it
under the terms of the GNU Affero General Public License as published by the
Free Software Foundation, version 3.

This program is distributed "as is" WITHOUT ANY WARRANTY of any kind,
including merchantability or fitness for a particular purpose.

If you modify this program and run it on a server or offer it as a hosted
service (SaaS, cloud, white-label, etc.), you MUST release your complete
modified source code under AGPL-3.0.

## 🌟 Features

- **🔐 Privacy-First Wallet Integration**: Secure connection with Midnight-compatible wallets (Lace)
- **📊 Real-Time Glucose Monitoring**: Track and visualize CGM data from Dexcom or Libre devices
- **🎯 Gamification**: Earn streaks and GlucoPoints for maintaining target glucose ranges
- **💰 Blockchain Rewards**: Earn $GLUCO tokens stored securely on Midnight devnet
- **📈 Interactive Charts**: 24-hour glucose trend visualization with target range indicators
- **🎨 Modern UI**: Glassmorphism design with digital blue theme and smooth animations
- **🌙 Dark Mode**: Built-in theme support for comfortable viewing

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first styling
- **Shadcn/ui** - Accessible component library built on Radix UI

### Blockchain Integration
- **@midnight-ntwrk/wallet SDK** - Official Midnight wallet integration
- **Midnight Devnet** - Blockchain network (via Ankr RPC)

### State Management & Data
- **TanStack Query** - Server state management
- **React Context** - Wallet state management
- **LocalStorage** - Connection persistence

### UI Components
- **Recharts** - Data visualization for glucose charts
- **Lucide React** - Icon system
- **Sonner** - Toast notifications
- **React Hook Form** - Form handling with Zod validation

## 📁 Project Structure

```
glucovery/
├── src/
│   ├── components/
│   │   ├── ui/                      # Shadcn UI primitives
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (50+ components)
│   │   ├── DevModeWarning.tsx       # Dev mode notification banner
│   │   ├── GlucoseChart.tsx         # Recharts glucose visualization
│   │   ├── NavLink.tsx              # Navigation link component
│   │   ├── NetworkStatus.tsx        # Blockchain network indicator
│   │   ├── WalletButton.tsx         # Wallet connection UI
│   │   └── WalletInstallPrompt.tsx  # Installation guide for Lace wallet
│   │
│   ├── contexts/
│   │   └── WalletContext.tsx        # Wallet state management & event handling
│   │
│   ├── hooks/
│   │   ├── use-mobile.tsx           # Responsive breakpoint detection
│   │   └── use-toast.ts             # Toast notification hook
│   │
│   ├── lib/
│   │   ├── midnight-config.ts       # Network configs, RPC endpoints, wallet detection
│   │   ├── midnight-errors.ts       # Custom error types & recovery actions
│   │   └── utils.ts                 # Utility functions (cn, etc.)
│   │
│   ├── pages/
│   │   ├── Landing.tsx              # Landing page with wallet install prompt
│   │   ├── Onboarding.tsx           # User onboarding flow
│   │   ├── Dashboard.tsx            # Main dashboard with glucose data
│   │   ├── ConnectCGM.tsx           # CGM device connection
│   │   ├── Rewards.tsx              # $GLUCO rewards & vault
│   │   ├── Settings.tsx             # User settings
│   │   ├── NotFound.tsx             # 404 page
│   │   └── Index.tsx                # Fallback route
│   │
│   ├── App.tsx                      # Root component with routing
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles & design tokens
│
├── public/
│   ├── robots.txt                   # SEO configuration
│   └── favicon.ico
│
├── tailwind.config.ts               # Tailwind configuration
├── vite.config.ts                   # Vite configuration
├── tsconfig.json                    # TypeScript configuration
└── package.json                     # Dependencies & scripts
```

## 🏗️ Architecture

### Wallet Integration Layer

The wallet integration is built around the `@midnight-ntwrk/wallet` SDK and consists of three core modules:

#### 1. **Midnight Configuration** (`src/lib/midnight-config.ts`)

Centralized configuration for Midnight network integration:

```typescript
// Network configurations
DEFAULT_NETWORK = {
  name: "Midnight Devnet",
  chainId: "midnight-devnet",
  rpcUrl: "https://rpc.ankr.com/midnight_testnet", // Ankr public endpoint
  explorerUrl: "https://explorer.midnight.network"
}

// Detection & connection utilities
- detectMidnightWallet(): boolean          // Detect window.midnight injection
- waitForWalletInjection(): Promise<bool>  // Wait up to 3s for wallet
- getWalletProviderName(): string          // Identify wallet (Lace/Eternl)
- isMobileDevice(): boolean                // Mobile detection
- supportsWalletExtensions(): boolean      // Browser compatibility check
```

**RPC Endpoint**: Uses Ankr's public Midnight testnet RPC for reliable, production-grade connectivity.

**Detection Strategy**: Implements a progressive detection flow:
1. Check `window.midnight` (primary)
2. Check `window.cardano?.midnight` (Lace-specific)
3. Wait up to 3 seconds for wallet injection (wallets inject after page load)
4. Periodic re-detection every 2 seconds when not found

#### 2. **Error Handling** (`src/lib/midnight-errors.ts`)

Custom error hierarchy with recovery actions:

```typescript
enum WalletErrorCode {
  WALLET_NOT_DETECTED      // Wallet extension not installed
  NOT_INSTALLED            // window.midnight undefined
  CONNECTION_REJECTED      // User denied connection
  CONNECTION_TIMEOUT       // 30s timeout exceeded
  NETWORK_ERROR           // RPC connectivity issues
  INVALID_RESPONSE        // Malformed wallet response
  INCOMPATIBLE_BROWSER    // Non-Chromium browser
  MOBILE_NOT_SUPPORTED    // Mobile browser detected
  WRONG_NETWORK          // Incorrect chain ID
  WALLET_LOCKED          // Wallet extension locked
  UNKNOWN_ERROR          // Catch-all error
}

// Each error includes:
- code: WalletErrorCode
- message: User-friendly description
- details: Technical error context
- recovery: Suggested action (ERROR_RECOVERY_ACTIONS map)
```

**Production Safety**: Mock wallet fallback is **disabled in production mode**. Only development mode allows mock connections with visible warning banners.

#### 3. **Wallet Context** (`src/contexts/WalletContext.tsx`)

React Context providing wallet state and methods across the app:

**State Management**:
```typescript
interface WalletContextType {
  address: string | null           // Connected wallet address
  isConnected: boolean             // Connection status
  isConnecting: boolean            // Loading state
  network: NetworkConfig           // Current network config
  error: MidnightWalletError | null // Error state
  walletDetected: boolean          // Wallet availability
  
  // Methods
  connect(): Promise<void>         // Initiate connection
  disconnect(): void               // Disconnect wallet
  clearError(): void               // Clear error state
  recheckWallet(): Promise<void>   // Re-detect wallet
}
```

**Connection Flow**:
```typescript
async connect() {
  1. Pre-checks:
     - Mobile device detection → MOBILE_NOT_SUPPORTED
     - Browser compatibility → INCOMPATIBLE_BROWSER
  
  2. Wait for wallet injection (3s timeout)
     - If not found → WALLET_NOT_DETECTED
  
  3. Verify wallet installation
     - Check window.midnight → NOT_INSTALLED
  
  4. Attempt connection with 30s timeout
     - Race between wallet.connect() and timeout
     - Handle user rejection → CONNECTION_REJECTED
     - Network errors → NETWORK_ERROR
  
  5. Persist connection
     - Save address to localStorage
     - Update context state
     - Emit success toast
}
```

**Event Listeners**:
```typescript
window.midnight.on('accountsChanged', handleAccountsChanged)
  → Update address or disconnect if empty

window.midnight.on('disconnect', handleDisconnect)
  → Clear state and localStorage
```

**Persistence**:
- Connection state saved to `localStorage.midnight_wallet_address`
- Auto-reconnect on mount if valid session exists
- Validates saved address with `getAccounts()` before restoring

**Development Mode**:
- Mock wallet available only in `NODE_ENV === 'development'`
- Toast prompt: "Use mock wallet for testing?"
- Generates mock address: `midnight1{random}`
- Displays warning banner via `<DevModeWarning />`

### UI Components

#### **WalletButton** (`src/components/WalletButton.tsx`)

Main wallet interaction component with state-based rendering:

```typescript
// States:
- Connecting: Loading spinner + "Connecting..."
- Connected: 
    → Address display (first 6 + last 4 chars)
    → Network badge (Midnight Devnet)
    → Dropdown menu:
        - Copy address
        - View on explorer
        - Disconnect
- Error: 
    → Error message display
    → Recovery action button (based on error.code)
    → Examples:
        * WALLET_NOT_DETECTED → "Install Lace Wallet" (opens Chrome Store)
        * CONNECTION_REJECTED → "Retry Connection"
        * WALLET_LOCKED → "Unlock Wallet"
- Disconnected: "Connect Wallet" button
```

#### **WalletInstallPrompt** (`src/components/WalletInstallPrompt.tsx`)

Full-page installation guide shown when wallet not detected:

```typescript
// Features:
- Hero section with Wallet icon
- 3-step installation guide:
    1. Install Lace from Chrome Web Store
    2. Create or import wallet
    3. Return and connect
- Action buttons:
    → Primary: "Install Lace Wallet" (external link)
    → Secondary: "I Already Have Lace" (triggers recheckWallet)
- Mobile fallback message
- Glassmorphism card design with digital blue theme
```

**Display Logic**: Shown on Landing page when `!walletDetected && !isConnected`

#### **NetworkStatus** (`src/components/NetworkStatus.tsx`)

Live network indicator component:

```typescript
// Displays:
- Network name (Midnight Devnet)
- RPC endpoint
- Connection health indicator (green pulse)
- Refresh button (re-checks wallet)
```

#### **DevModeWarning** (`src/components/DevModeWarning.tsx`)

Development mode notification banner:

```typescript
// Conditions:
- Only renders in development mode
- Only shows if mock wallet is active
- Dismissible (persists to localStorage)

// Message:
"⚠️ Development Mode: Using mock wallet. Install Lace for real transactions."
```

### Routing & Pages

**Route Configuration** (`src/App.tsx`):
```typescript
<BrowserRouter>
  <Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/onboarding" element={<Onboarding />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/connect-cgm" element={<ConnectCGM />} />
    <Route path="/rewards" element={<Rewards />} />
    <Route path="/settings" element={<Settings />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>
```

**Key Pages**:

- **Landing**: Hero page with wallet install prompt or connect button
- **Dashboard**: Main app interface showing:
  - Current glucose reading (mg/dL)
  - 24-hour glucose chart (Recharts)
  - Streak counter & GlucoPoints balance
  - Time-in-range percentage (target: 70-180 mg/dL)
  - Quick action cards (Connect CGM, View Rewards)
- **ConnectCGM**: Device pairing flow for Dexcom/Libre
- **Rewards**: $GLUCO token vault and transaction history
- **Settings**: User preferences and account management

### Design System

**Theme Architecture** (`src/index.css` + `tailwind.config.ts`):

```css
/* HSL-based semantic tokens */
:root {
  --background: 222.2 84% 4.9%;        /* Deep navy */
  --foreground: 210 40% 98%;           /* Off-white text */
  
  --primary: 217.2 91.2% 59.8%;        /* Digital blue */
  --primary-foreground: 222.2 47.4% 11.2%;
  
  --success: 142.1 76.2% 36.3%;        /* In-range green */
  --warning: 47.9 95.8% 53.1%;         /* High glucose yellow */
  --danger: 0 84.2% 60.2%;             /* Low glucose red */
  
  --border: 217.2 32.6% 17.5%;         /* Subtle borders */
  --input: 217.2 32.6% 17.5%;
  
  /* Glassmorphism */
  --glass-card: rgba(15, 23, 42, 0.6);  /* Backdrop for cards */
}

/* Custom animations */
@keyframes fade-in { ... }
@keyframes pulse-glow { ... }
@keyframes glucose-number { ... }  /* Smooth number transitions */

/* Utility classes */
.glass-card {
  @apply backdrop-blur-xl bg-background/60 border-border/50;
}

.glucose-number {
  @apply font-mono tabular-nums;
  animation: glucose-number 0.3s ease-out;
}
```

**Component Variants** (class-variance-authority):
- All Shadcn components use semantic tokens (no hardcoded colors)
- Variants: `default`, `primary`, `secondary`, `success`, `warning`, `destructive`, `ghost`, `outline`

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ or **Bun** runtime
- **Lace Wallet** extension (Chrome/Brave/Edge)
  - Install: [Lace Wallet on Chrome Web Store](https://chrome.google.com/webstore/detail/lace-wallet)
- Desktop browser (mobile not supported for wallet extensions)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd glucovery
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Set up Lace Wallet**
   - Install Lace extension from Chrome Web Store
   - Create a new wallet or import existing
   - **Important**: Switch to Midnight Devnet in wallet settings

### Development

```bash
# Start dev server (with hot reload)
npm run dev

# Development server runs at http://localhost:5173
# Mock wallet available if Lace not installed
```

**Development Mode Features**:
- Mock wallet fallback (generates `midnight1{random}` address)
- Console logging for wallet detection steps
- Warning banner when using mock connections
- Hot module replacement (HMR)

### Build

```bash
# Production build
npm run build

# Preview production build
npm run preview

# Development build (includes mock wallet)
npm run build:dev
```

**Production Differences**:
- Mock wallet **disabled** (requires real Lace installation)
- Optimized bundle with tree-shaking
- Minified and compressed assets

### Linting

```bash
npm run lint
```

## 🔌 Midnight SDK Integration Details

### SDK Version
- **@midnight-ntwrk/wallet**: `^5.0.0`

### Network Configuration

**Devnet RPC**:
```typescript
{
  name: "Midnight Devnet",
  chainId: "midnight-devnet",
  rpcUrl: "https://rpc.ankr.com/midnight_testnet",
  explorerUrl: "https://explorer.midnight.network"
}
```

**Why Ankr?**
- Production-grade infrastructure
- High uptime SLA
- Free tier for development
- Automatic failover and load balancing

### Wallet API Usage

**Detection**:
```typescript
// Primary detection
if (window.midnight) { /* Wallet available */ }

// Lace-specific detection
if (window.cardano?.midnight) { /* Lace wallet */ }
```

**Connection**:
```typescript
const accounts = await window.midnight.connect();
// Returns: [{ address: "midnight1...", publicKey?: "..." }]
```

**Event Handling**:
```typescript
window.midnight.on('accountsChanged', (accounts) => {
  // User switched accounts or disconnected
});

window.midnight.on('disconnect', () => {
  // Wallet disconnected (extension disabled, etc.)
});
```

**Disconnection**:
```typescript
await window.midnight.disconnect();
```

**Account Queries**:
```typescript
const accounts = await window.midnight.getAccounts();
const isConnected = window.midnight.isConnected();
```

### Security Considerations

1. **No Private Keys in Frontend**: All keys managed by Lace extension
2. **Connection Persistence**: Address stored in localStorage (not sensitive)
3. **Session Validation**: Verifies `getAccounts()` on mount before restoring
4. **Network Verification**: Could add chainId validation (future enhancement)
5. **Production Safety**: Mock wallet strictly disabled in production builds

### Future SDK Enhancements

- [ ] Transaction signing for $GLUCO rewards distribution
- [ ] Smart contract interaction for CGM data verification
- [ ] Multi-wallet support (Eternl, Flint)
- [ ] Network switching UI (Devnet ↔ Testnet ↔ Mainnet)
- [ ] Hardware wallet support (Ledger, Trezor via Lace)

## 🧪 Testing

### Manual Testing Checklist

**Wallet Detection**:
- [ ] Lace not installed → Shows `WalletInstallPrompt`
- [ ] Lace installed → Shows "Connect Wallet" button
- [ ] Lace installed but locked → Shows "Unlock Wallet" error

**Connection Flow**:
- [ ] Connect succeeds → Address displayed, saved to localStorage
- [ ] User rejects → Error toast with "Retry Connection"
- [ ] Connection timeout (30s) → Timeout error with retry option

**Wallet Events**:
- [ ] Switch account in Lace → Address updates, toast notification
- [ ] Disconnect in Lace → State cleared, localStorage cleaned
- [ ] Disable extension → Disconnect event fired

**Persistence**:
- [ ] Refresh page while connected → Auto-reconnects
- [ ] Clear localStorage → Connection reset

**Development Mode**:
- [ ] Mock wallet prompt appears when Lace not found
- [ ] Mock wallet generates valid `midnight1...` address
- [ ] Warning banner displays when using mock wallet
- [ ] Mock wallet disabled in production build

## 📦 Deployment

### Build Output
```bash
npm run build
# Output: dist/ directory

dist/
├── index.html
├── assets/
│   ├── index-[hash].js    # Main bundle (code-split)
│   ├── index-[hash].css   # Compiled styles
│   └── vendor-[hash].js   # Third-party libraries
```

### Environment Variables

Currently no env vars required (RPC endpoint is public). For production:

```env
# Future: Private RPC endpoint
VITE_MIDNIGHT_RPC_URL=https://your-private-rpc.com

# Future: Analytics
VITE_GA_TRACKING_ID=G-XXXXXXXXXX
```

### Hosting Options

**Static Hosting** (Recommended):
- Vercel / Netlify / Cloudflare Pages
- GitHub Pages
- AWS S3 + CloudFront

**Configuration**:
- SPA routing: Redirect all routes to `/index.html`
- HTTPS required (wallets won't inject on HTTP)
- Custom domain optional

### Production Checklist
- [ ] Build with `npm run build` (not `build:dev`)
- [ ] Verify mock wallet disabled
- [ ] Test Lace connection on production domain
- [ ] Configure HTTPS
- [ ] Set up SPA fallback routing
- [ ] Add CSP headers (optional)

## 🤝 Contributing

### Code Style
- TypeScript strict mode enabled
- ESLint configuration enforced
- Prettier for formatting (4 spaces, semicolons)
- Component naming: PascalCase
- File naming: kebab-case for utilities, PascalCase for components

### Component Guidelines
1. **Keep components small and focused** (<200 lines)
2. **Use semantic tokens** (no hardcoded colors like `text-white`)
3. **Leverage Shadcn variants** (customize in component files)
4. **Extract hooks** for complex logic (prefer composition)
5. **Add JSDoc comments** for public APIs

### Pull Request Process
1. Create feature branch from `main`
2. Update documentation for API changes
3. Test wallet integration flows
4. Ensure production build succeeds
5. Request review from maintainers

## 📄 License

[Add your license here]

## 🔗 Resources

- [Midnight Network Docs](https://docs.midnight.network/)
- [Lace Wallet Integration Guide](https://docs.midnight.network/develop/how-to/lace-wallet)
- [Ankr RPC Documentation](https://www.ankr.com/docs/rpc-service/chains/chains-list/#midnight)
- [Shadcn/ui Components](https://ui.shadcn.com/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## 💬 Support

- Discord: [Midnight Community](https://discord.gg/midnight)
- Issues: [GitHub Issues](link-to-issues)
- Email: support@glucovery.io

---

**Built with ❤️ using Midnight Network**
