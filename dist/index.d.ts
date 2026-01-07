import * as React$1 from 'react';
import { BCS } from 'supra-l1-sdk-core';
import { ClassValue } from 'clsx';
import * as class_variance_authority_types from 'class-variance-authority/types';
import { VariantProps } from 'class-variance-authority';
import * as react_jsx_runtime from 'react/jsx-runtime';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Toaster as Toaster$1 } from 'sonner';

interface UserProfile {
    address: string;
    username: string | null;
    profileImage: string | null;
}
interface ConnectWalletHandlerProps {
    onConnect?: (account: string) => void;
    onDisconnect?: () => void;
    children: (props: {
        isConnected: boolean;
        accounts: string[];
        loading: boolean;
        balance: string;
        userProfile: UserProfile | null;
        handleConnect: () => void;
        handleDisconnect: () => void;
    }) => React.ReactNode;
}
declare const ConnectWalletHandler: React.FC<ConnectWalletHandlerProps>;

type WalletType = 'starkey' | 'ribbit';
interface WalletCapabilities {
    signMessage: boolean;
    accountSwitching: boolean;
    networkSwitching: boolean;
    rawTransactions: boolean;
    eventListeners: boolean;
    tokenRevalidation: boolean;
}
declare const WALLET_EVENTS: {
    readonly CONNECTED: "wallet-connected";
    readonly PRESIGNED_STATE: "presigned-state";
    readonly POSTSIGNED_STATE: "postsigned-state";
    readonly ERROR: "wallet-error";
};
declare const useSupraMultiWallet: () => {
    selectedWallet: WalletType;
    walletCapabilities: WalletCapabilities;
    getAvailableWallets: () => {
        type: WalletType;
        name: string;
        isInstalled: boolean;
        capabilities: WalletCapabilities;
    }[];
    getCurrentProvider: () => any;
    isExtensionInstalled: boolean;
    accounts: string[];
    networkData: any;
    balance: string;
    transactions: {
        hash: string;
    }[];
    selectedChainId: string;
    connectWallet: (walletType?: WalletType) => Promise<boolean>;
    disconnectWallet: () => Promise<void>;
    sendRawTransaction: (moduleAddress?: string, moduleName?: string, functionName?: string, params?: any[], runTimeParams?: any[], txExpiryTime?: number) => Promise<any>;
    signMessage: (message: string, nonce?: string, account?: any, forceSign?: boolean) => Promise<any>;
    setSelectedChainId: React$1.Dispatch<React$1.SetStateAction<string>>;
    loading: boolean;
};

interface ModuleABI {
    address: string;
    name: string;
    friends?: string[];
    exposed_functions: Array<{
        name: string;
        visibility?: string;
        is_entry?: boolean;
        is_view?: boolean;
        generic_type_params?: Array<{
            constraints?: any[];
        }>;
        params: string[];
        return?: string[];
    }>;
    structs?: Array<{
        name: string;
        is_native?: boolean;
        abilities?: string[];
        generic_type_params?: any[];
        fields?: Array<{
            name: string;
            type: string;
        }>;
    }>;
}
interface ABIStorage {
    [moduleAddress: string]: {
        [moduleName: string]: ModuleABI;
    };
}
declare function getStoredABI(moduleAddress: string, moduleName: string): ModuleABI | null;

declare const useConversionUtils: () => {
    stringToUint8Array: (humanReadableStr: string) => Uint8Array<ArrayBufferLike>;
    addressToUint8Array: (cryptoAddress: string) => Uint8Array<ArrayBufferLike>;
    serializeString: (humanReadableStr: string) => Uint8Array<ArrayBufferLike>;
    serializeUint8: (value: number | string) => Uint8Array<ArrayBufferLike>;
    serializeUint16: (value: number | string | bigint) => Uint8Array<ArrayBufferLike>;
    serializeUint32: (value: number | string | bigint) => Uint8Array<ArrayBufferLike>;
    serializeUint64: (value: number | string | bigint) => Uint8Array<ArrayBufferLike>;
    serializeUint128: (value: number | string | bigint) => Uint8Array<ArrayBufferLike>;
    serializeU256: (value: bigint) => Uint8Array<ArrayBufferLike>;
    serializeBool: (value: boolean) => Uint8Array<ArrayBufferLike>;
    serializeVector: (values: any[], type: "u8" | "u64" | "bool" | "string" | "address") => Uint8Array<ArrayBufferLike>;
    deserializeString: (uint8Array: string) => Uint8Array<ArrayBufferLike>;
    deserializeVector: (uint8Array: Uint8Array) => any[];
    hexToString: (hex: string, type: string) => string;
    stringToHex: (str: string) => string;
    serializeValueByType: (value: any, type: string, serializer?: BCS.Serializer) => Uint8Array;
    serializeArgsFromTypes: (args: any[], paramTypes: string[]) => Uint8Array[];
    fetchModuleABI: (moduleAddress: string, moduleName: string, rpcUrl?: string) => Promise<ModuleABI>;
    getFunctionParamTypes: (moduleAddress: string, moduleName: string, functionName: string, rpcUrl?: string) => Promise<string[]>;
    serializeTransactionArgs: (args: any[], moduleAddress: string, moduleName: string, functionName: string, rpcUrl?: string) => Promise<Uint8Array[]>;
};

declare function cn(...inputs: ClassValue[]): string;
declare function standardizeAddress(address: string): string;

declare const buttonVariants: (props?: ({
    variant?: "link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null | undefined;
    size?: "default" | "sm" | "lg" | "icon" | null | undefined;
} & class_variance_authority_types.ClassProp) | undefined) => string;
interface ButtonProps extends React$1.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
    asChild?: boolean;
}
declare const Button: React$1.ForwardRefExoticComponent<ButtonProps & React$1.RefAttributes<HTMLButtonElement>>;

declare const Dialog: React$1.FC<DialogPrimitive.DialogProps>;
declare const DialogTrigger: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogTriggerProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogPortal: React$1.FC<DialogPrimitive.DialogPortalProps>;
declare const DialogClose: React$1.ForwardRefExoticComponent<DialogPrimitive.DialogCloseProps & React$1.RefAttributes<HTMLButtonElement>>;
declare const DialogOverlay: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogOverlayProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogContent: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogContentProps & React$1.RefAttributes<HTMLDivElement>, "ref"> & React$1.RefAttributes<HTMLDivElement>>;
declare const DialogHeader: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
    displayName: string;
};
declare const DialogFooter: {
    ({ className, ...props }: React$1.HTMLAttributes<HTMLDivElement>): react_jsx_runtime.JSX.Element;
    displayName: string;
};
declare const DialogTitle: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogTitleProps & React$1.RefAttributes<HTMLHeadingElement>, "ref"> & React$1.RefAttributes<HTMLHeadingElement>>;
declare const DialogDescription: React$1.ForwardRefExoticComponent<Omit<DialogPrimitive.DialogDescriptionProps & React$1.RefAttributes<HTMLParagraphElement>, "ref"> & React$1.RefAttributes<HTMLParagraphElement>>;

type ToasterProps = React.ComponentProps<typeof Toaster$1>;
declare const Toaster: ({ theme, ...props }: ToasterProps) => react_jsx_runtime.JSX.Element;

export { type ABIStorage, Button, type ButtonProps, ConnectWalletHandler, type ConnectWalletHandlerProps, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, type ModuleABI, Toaster, type UserProfile, WALLET_EVENTS, type WalletType, buttonVariants, cn, getStoredABI, standardizeAddress, useConversionUtils, useSupraMultiWallet };
