// Main exports
export { ConnectWalletHandler } from './components/ConnectWalletHandler';
export type { ConnectWalletHandlerProps, UserProfile } from './components/ConnectWalletHandler';

// Hooks
export { default as useSupraMultiWallet } from './hooks/useSupraMultiWallet';
export type { WalletType } from './hooks/useSupraMultiWallet';
export { WALLET_EVENTS } from './hooks/useSupraMultiWallet';

export { default as useConversionUtils } from './hooks/useConversionUtils';

// Utils
export { cn, standardizeAddress } from './lib/utils';
export { getStoredABI } from './lib/abiStorage';
export type { ModuleABI, ABIStorage } from './lib/abiStorage';

// UI Components
export { Button, buttonVariants } from './components/ui/button';
export type { ButtonProps } from './components/ui/button';

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from './components/ui/dialog';

export { Toaster } from './components/ui/sonner';

// Assets
export { WALLET_ICONS, starkeyIcon, ribbitIcon } from './assets/walletIcons';
export type { WalletIcons } from './components/ConnectWalletHandler';