"use client";
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Button: () => Button2,
  ConnectWalletHandler: () => ConnectWalletHandler,
  Dialog: () => Dialog2,
  DialogClose: () => DialogClose,
  DialogContent: () => DialogContent2,
  DialogDescription: () => DialogDescription2,
  DialogFooter: () => DialogFooter2,
  DialogHeader: () => DialogHeader2,
  DialogOverlay: () => DialogOverlay2,
  DialogPortal: () => DialogPortal2,
  DialogTitle: () => DialogTitle2,
  DialogTrigger: () => DialogTrigger,
  Toaster: () => Toaster,
  WALLET_EVENTS: () => WALLET_EVENTS2,
  buttonVariants: () => buttonVariants2,
  cn: () => cn2,
  getStoredABI: () => getStoredABI,
  standardizeAddress: () => standardizeAddress,
  useConversionUtils: () => useConversionUtils_default,
  useSupraMultiWallet: () => useSupraMultiWallet_default2
});
module.exports = __toCommonJS(index_exports);

// src/components/ConnectWalletHandler.tsx
var import_react2 = require("react");

// components/ui/dialog.tsx
var React = __toESM(require("react"));
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"));
var import_lucide_react = require("lucide-react");

// lib/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// components/ui/dialog.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var Dialog = DialogPrimitive.Root;
var DialogPortal = DialogPrimitive.Portal;
var DialogOverlay = React.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DialogPrimitive.Overlay,
    __spreadValues({
      ref,
      className: cn(
        "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props)
  ) });
});
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName;
var DialogContent = React.forwardRef((_a, ref) => {
  var _b = _a, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      DialogPrimitive.Content,
      __spreadProps(__spreadValues({
        ref,
        className: cn(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
          className
        )
      }, props), {
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPrimitive.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_lucide_react.X, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      })
    )
  ] });
});
DialogContent.displayName = DialogPrimitive.Content.displayName;
var DialogHeader = (_a) => {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col space-y-1.5 text-center sm:text-left",
        className
      )
    }, props)
  );
};
DialogHeader.displayName = "DialogHeader";
var DialogFooter = (_a) => {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    __spreadValues({
      className: cn(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )
    }, props)
  );
};
DialogFooter.displayName = "DialogFooter";
var DialogTitle = React.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DialogPrimitive.Title,
    __spreadValues({
      ref,
      className: cn(
        "text-lg font-semibold leading-none tracking-tight",
        className
      )
    }, props)
  );
});
DialogTitle.displayName = DialogPrimitive.Title.displayName;
var DialogDescription = React.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    DialogPrimitive.Description,
    __spreadValues({
      ref,
      className: cn("text-sm text-muted-foreground", className)
    }, props)
  );
});
DialogDescription.displayName = DialogPrimitive.Description.displayName;

// src/components/ConnectWalletHandler.tsx
var import_react_visually_hidden = require("@radix-ui/react-visually-hidden");
var import_sonner2 = require("sonner");

// components/ui/button.tsx
var React2 = __toESM(require("react"));
var import_react_slot = require("@radix-ui/react-slot");
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime2 = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority.cva)(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React2.forwardRef(
  (_a, ref) => {
    var _b = _a, { className, variant, size, asChild = false } = _b, props = __objRest(_b, ["className", "variant", "size", "asChild"]);
    const Comp = asChild ? import_react_slot.Slot : "button";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Comp,
      __spreadValues({
        className: cn(buttonVariants({ variant, size, className })),
        ref
      }, props)
    );
  }
);
Button.displayName = "Button";

// src/components/ConnectWalletHandler.tsx
var import_framer_motion = require("framer-motion");
var import_lucide_react2 = require("lucide-react");

// hooks/useSupraMultiWallet.ts
var import_react = require("react");
var import_tweetnacl = __toESM(require("tweetnacl"));
var import_navigation = require("next/navigation");
var import_sonner = require("sonner");
var import_ribbit_wallet_connect = require("ribbit-wallet-connect");
var WALLET_CONFIGS = {
  starkey: {
    capabilities: {
      signMessage: true,
      accountSwitching: true,
      networkSwitching: true,
      rawTransactions: true,
      eventListeners: true,
      tokenRevalidation: true
    },
    provider: () => {
      var _a;
      return typeof window !== "undefined" && ((_a = window == null ? void 0 : window.starkey) == null ? void 0 : _a.supra);
    }
  },
  ribbit: {
    capabilities: {
      signMessage: true,
      accountSwitching: false,
      // Ribbit doesn't support account switching
      networkSwitching: false,
      // Ribbit network switching happens in-app
      rawTransactions: true,
      eventListeners: false,
      tokenRevalidation: false
      // Ribbit doesn't support token revalidation
    },
    provider: () => (0, import_ribbit_wallet_connect.initSdk)()
  }
};
var WALLET_EVENTS = {
  CONNECTED: "wallet-connected",
  PRESIGNED_STATE: "presigned-state",
  POSTSIGNED_STATE: "postsigned-state",
  ERROR: "wallet-error"
};
var getCookie = (name) => {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((r) => r.startsWith(name + "="));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : null;
};
var STORAGE_KEY = "multiwallet.selectedWallet";
var setStoredWalletType = (walletType) => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem(STORAGE_KEY, walletType);
      return;
    }
  } catch (e) {
    console.warn("localStorage not available");
  }
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      sessionStorage.setItem(STORAGE_KEY, walletType);
      return;
    }
  } catch (e) {
    console.warn("sessionStorage not available");
  }
  try {
    if (typeof document !== "undefined") {
      document.cookie = `${STORAGE_KEY}=${walletType}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
      return;
    }
  } catch (e) {
    console.warn("cookies not available");
  }
};
var getStoredWalletType = () => {
  if (typeof window === "undefined") return "starkey";
  try {
    if (window.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("localStorage read failed");
  }
  try {
    if (window.sessionStorage) {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("sessionStorage read failed");
  }
  try {
    if (typeof document !== "undefined") {
      const stored = getCookie(STORAGE_KEY);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("cookie read failed");
  }
  return "starkey";
};
var clearStoredWalletType = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch (e) {
  }
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  } catch (e) {
  }
  try {
    if (typeof document !== "undefined") {
      document.cookie = `${STORAGE_KEY}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    }
  } catch (e) {
  }
};
var useSupraMultiWallet = () => {
  const router = (0, import_navigation.useRouter)();
  const [selectedWallet, setSelectedWallet] = (0, import_react.useState)("starkey");
  const [walletCapabilities, setWalletCapabilities] = (0, import_react.useState)(
    WALLET_CONFIGS["starkey"].capabilities
  );
  (0, import_react.useEffect)(() => {
    const stored = getStoredWalletType();
    if (stored !== "starkey") {
      setSelectedWallet(stored);
      setWalletCapabilities(WALLET_CONFIGS[stored].capabilities);
    }
  }, []);
  const [supraProvider, setSupraProvider] = (0, import_react.useState)(
    WALLET_CONFIGS.starkey.provider()
  );
  const [ribbitProvider, setRibbitProvider] = (0, import_react.useState)(
    WALLET_CONFIGS.ribbit.provider()
  );
  const [isExtensionInstalled, setIsExtensionInstalled] = (0, import_react.useState)(false);
  const [accounts, setAccounts] = (0, import_react.useState)([]);
  const [networkData, setNetworkData] = (0, import_react.useState)();
  const [balance, setBalance] = (0, import_react.useState)("");
  const [loading, setLoading] = (0, import_react.useState)(false);
  const [justRequestedRelative, setJustRequestedRelative] = (0, import_react.useState)(false);
  const [transactions, setTransactions] = (0, import_react.useState)([]);
  const [selectedChainId, setSelectedChainId] = (0, import_react.useState)("");
  const addTransactions = (hash) => {
    setTransactions((prev) => [{ hash }, ...prev]);
  };
  const getCurrentProvider = () => {
    switch (selectedWallet) {
      case "starkey": {
        return supraProvider;
      }
      case "ribbit": {
        return ribbitProvider;
      }
      default: {
        return supraProvider;
      }
    }
  };
  const checkExtensionInstalled = async () => {
    switch (selectedWallet) {
      case "starkey": {
        const provider = WALLET_CONFIGS.starkey.provider();
        setSupraProvider(provider);
        setIsExtensionInstalled(!!provider);
        return !!provider;
      }
      case "ribbit": {
        const provider = WALLET_CONFIGS.ribbit.provider();
        if (!provider) {
          setRibbitProvider(null);
          setIsExtensionInstalled(false);
          return false;
        }
        try {
          setRibbitProvider(provider);
          setIsExtensionInstalled(true);
          return true;
        } catch (error) {
          console.error("Error checking Ribbit wallet readiness:", error);
          setRibbitProvider(null);
          setIsExtensionInstalled(false);
          return false;
        }
      }
      default: {
        return false;
      }
    }
  };
  (0, import_react.useEffect)(() => {
    checkExtensionInstalled();
    if (isExtensionInstalled) {
      updateAccounts();
    }
  }, [selectedWallet, isExtensionInstalled]);
  (0, import_react.useEffect)(() => {
    const checkExtension = async () => {
      return await checkExtensionInstalled();
    };
    checkExtension().then((isInstalled) => {
      if (isInstalled && selectedWallet === "ribbit") {
        updateAccounts();
      }
    });
    const intv = setInterval(async () => {
      const isInstalled = await checkExtension();
      if (isInstalled) {
        clearInterval(intv);
        if (selectedWallet === "ribbit") {
          updateAccounts();
        }
      }
    }, 1e3);
    setTimeout(() => {
      clearInterval(intv);
    }, 5e3);
    return () => clearInterval(intv);
  }, [selectedWallet]);
  const checkIsExtensionInstalled = () => {
    const intervalId = setInterval(async () => {
      const isInstalled = await checkExtensionInstalled();
      if (isInstalled) {
        clearInterval(intervalId);
        updateAccounts();
      }
    }, 500);
    setTimeout(() => clearInterval(intervalId), 5e3);
  };
  const updateAccounts = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          const responseAcc = await provider.account();
          setAccounts(responseAcc.length > 0 ? responseAcc : []);
          if (responseAcc.length > 0) {
            localStorage.setItem("starkey.accounts.0", responseAcc[0]);
          }
          await updateBalance();
          await getNetworkData();
          break;
        }
        case "ribbit": {
          const wallet = provider.getWalletInfo();
          if (wallet == null ? void 0 : wallet.connected) {
            setAccounts([wallet.walletAddress]);
            await updateBalance();
          } else {
            setAccounts([]);
          }
          break;
        }
        default: {
          setAccounts([]);
          break;
        }
      }
    } catch (error) {
      console.error("updateAccounts error:", error);
      setAccounts([]);
      switch (selectedWallet) {
        case "starkey": {
          localStorage.removeItem("starkey.accounts.0");
          break;
        }
        case "ribbit": {
          break;
        }
      }
    }
  };
  const updateBalance = async () => {
    const provider = getCurrentProvider();
    if (!provider || !accounts.length) {
      setBalance("");
      return;
    }
    try {
      switch (selectedWallet) {
        case "starkey": {
          const balance2 = await provider.balance();
          if (balance2) {
            setBalance(`${balance2.formattedBalance} ${balance2.displayUnit}`);
          }
          break;
        }
        case "ribbit": {
          const walletBalanceRequest = {
            chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"),
            resourceType: "0x1::supra_coin::SupraCoin",
            decimals: 8
          };
          const balanceStr = await provider.getWalletBalance(
            walletBalanceRequest
          );
          console.log("Ribbit raw balance response:", balanceStr);
          setBalance(`${(balanceStr == null ? void 0 : balanceStr.balance) || 0} SUPRA`);
          break;
        }
        default: {
          setBalance("");
          break;
        }
      }
    } catch (error) {
      console.error("Error updating balance:", error);
      setBalance("");
    }
  };
  const getNetworkData = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          const data = await provider.getChainId();
          setNetworkData(data || {});
          return data;
        }
        case "ribbit": {
          const chainId = parseInt(
            process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
          );
          const mockNetworkData = { chainId: chainId.toString() };
          setNetworkData(mockNetworkData);
          return mockNetworkData;
        }
        default: {
          setNetworkData({});
          return {};
        }
      }
    } catch (error) {
      console.error("Error getting network data:", error);
      setNetworkData({});
      return {};
    }
  };
  const connectWallet = async (walletType) => {
    if (walletType) {
      updateSelectedWallet(walletType);
    }
    const provider = walletType ? WALLET_CONFIGS[walletType].provider() : getCurrentProvider();
    if (!provider) {
      (0, import_sonner.toast)("Extension not installed", {
        description: `Please install the ${walletType || selectedWallet} extension`
      });
      return false;
    }
    setLoading(true);
    try {
      switch (walletType || selectedWallet) {
        case "starkey": {
          await provider.connect();
          console.log("Wallet connection approved");
          await updateAccounts();
          const responseAcc = await provider.account();
          if (responseAcc.length == 0) {
            throw new Error("No account found");
          }
          if (responseAcc.length) {
            setAccounts(responseAcc);
            localStorage.setItem("isSigningWallet", "false");
            localStorage.setItem("starkey.accounts.0", responseAcc[0]);
            window.dispatchEvent(
              new CustomEvent(WALLET_EVENTS.PRESIGNED_STATE, {
                detail: {
                  timestamp: Date.now(),
                  account: accounts[0]
                }
              })
            );
            window.dispatchEvent(
              new CustomEvent(WALLET_EVENTS.CONNECTED, {
                detail: {
                  timestamp: Date.now(),
                  account: responseAcc[0],
                  wallet: "starkey"
                }
              })
            );
            try {
              const message = "To verify your account, please sign this message.";
              const nonce = "12345";
              const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
              console.log("Signature request initiated");
              const signatureResponse = await provider.signMessage({
                message: hexMessage,
                nonce
              });
              if (signatureResponse) {
                console.log("Signature approved");
                window.dispatchEvent(
                  new CustomEvent(WALLET_EVENTS.POSTSIGNED_STATE, {
                    detail: {
                      timestamp: Date.now(),
                      account: responseAcc[0]
                    }
                  })
                );
              }
            } catch (signError) {
              console.error("Signing failed", signError);
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS.ERROR, {
                  detail: {
                    timestamp: Date.now(),
                    error: signError
                  }
                })
              );
              throw signError;
            }
          }
          break;
        }
        case "ribbit": {
          const dappMetadata = {
            name: "multiwallet",
            description: "NFT Marketplace and Lootbox Platform",
            logo: window.location.origin + "/favicon.ico",
            url: window.location.origin
          };
          const response = await provider.connectToWallet(
            dappMetadata
          );
          if (response == null ? void 0 : response.connected) {
            console.log("Wallet connection approved");
          }
          if (response.walletAddress == null) {
            throw new Error("No account found");
          }
          if (response == null ? void 0 : response.connected) {
            await updateAccounts();
            if (response.walletAddress) {
              setAccounts([response.walletAddress]);
              localStorage.setItem("isSigningWallet", "false");
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS.PRESIGNED_STATE, {
                  detail: {
                    timestamp: Date.now(),
                    account: response.walletAddress
                  }
                })
              );
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS.CONNECTED, {
                  detail: {
                    timestamp: Date.now(),
                    account: response.walletAddress,
                    wallet: "ribbit"
                  }
                })
              );
              try {
                const message = "To verify your account, please sign this message.";
                const nonce = "12345";
                const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
                console.log("Signature request initiated");
                const signatureResponse = await provider.signMessage({
                  message: hexMessage,
                  nonce: parseInt(nonce),
                  chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6")
                });
                if (signatureResponse && signatureResponse.approved) {
                  console.log("Signature approved");
                  window.dispatchEvent(
                    new CustomEvent(WALLET_EVENTS.POSTSIGNED_STATE, {
                      detail: {
                        timestamp: Date.now(),
                        account: response.walletAddress
                      }
                    })
                  );
                } else {
                  throw new Error(signatureResponse.error || "Signing failed");
                }
              } catch (signError) {
                console.error("Signing failed", signError);
                window.dispatchEvent(
                  new CustomEvent(WALLET_EVENTS.ERROR, {
                    detail: {
                      timestamp: Date.now(),
                      error: signError
                    }
                  })
                );
                throw signError;
              }
            }
          } else {
            throw new Error("Connection rejected");
          }
          break;
        }
        default: {
          throw new Error(
            `Unsupported wallet: ${walletType || selectedWallet}`
          );
        }
      }
      return true;
    } catch (error) {
      console.error("Connect error:", error);
      window.dispatchEvent(
        new CustomEvent(WALLET_EVENTS.ERROR, {
          detail: {
            timestamp: Date.now(),
            error
          }
        })
      );
      return false;
    } finally {
      setLoading(false);
    }
  };
  const disconnectWallet = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          await provider.disconnect();
          break;
        }
        case "ribbit": {
          await provider.disconnect();
          break;
        }
      }
      resetWalletData();
      clearStoredWalletType();
      router.push("/");
    } catch (error) {
      console.error("Disconnect error:", error);
      resetWalletData();
      clearStoredWalletType();
    }
  };
  const resetWalletData = () => {
    setAccounts([]);
    setBalance("");
    setNetworkData({});
    switch (selectedWallet) {
      case "starkey": {
        localStorage.setItem("isSigningWallet", "false");
        localStorage.removeItem("starkey.accounts.0");
        break;
      }
      case "ribbit": {
        break;
      }
    }
  };
  const getSequenceNumber = async (address) => {
    const data = await fetch(
      `https://rpc-testnet.supra.com/rpc/v1/accounts/${address}`
    );
    if (!data.ok) {
      throw new Error(`Failed to fetch sequence number for ${address}`);
    }
    const accountData = await data.json();
    return accountData.sequence_number;
  };
  const sendRawTransaction = async (moduleAddress, moduleName, functionName, params, runTimeParams = [], txExpiryTime = Math.ceil(Date.now() / 1e3) + 3e3) => {
    const provider = getCurrentProvider();
    if (!provider || !accounts.length || !moduleAddress || !moduleName || !functionName)
      return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          if (!walletCapabilities.rawTransactions) {
            throw new Error("Raw transactions not supported by current wallet");
          }
          let networkData2 = await getNetworkData();
          if (networkData2.chainId !== process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID) {
            setSelectedChainId(
              () => process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
            );
            await provider.changeNetwork({
              chainId: process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
            });
          }
          const rawTxPayload = [
            accounts[0],
            0,
            // sequence number
            moduleAddress,
            moduleName,
            functionName,
            runTimeParams,
            params,
            {}
          ];
          const data = await provider.createRawTransactionData(rawTxPayload);
          const txHash = await provider.sendTransaction({
            data,
            from: accounts[0],
            to: moduleAddress,
            chainId: process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6",
            value: ""
          });
          addTransactions(txHash || "failed");
          return txHash;
        }
        case "ribbit": {
          if (!walletCapabilities.rawTransactions) {
            throw new Error("Raw transactions not supported by current wallet");
          }
          let chainId = import_ribbit_wallet_connect.SupraChainId.TESTNET;
          if (process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID == "6") {
            chainId = import_ribbit_wallet_connect.SupraChainId.TESTNET;
          } else if (process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID == "8") {
            chainId = import_ribbit_wallet_connect.SupraChainId.MAINNET;
          }
          const rawTxnRequest = {
            sender: accounts[0],
            // Use actual sender address
            moduleAddress,
            // Use provided module address
            moduleName,
            // Use provided module name
            functionName,
            // Use provided function name
            typeArgs: runTimeParams,
            // Use converted runtime parameters
            args: params || [],
            // Use provided parameters
            chainId
          };
          const rawTxnBase64 = await provider.createRawTransactionBuffer(rawTxnRequest);
          const response = await provider.signAndSendRawTransaction({
            rawTxn: rawTxnBase64,
            chainId,
            meta: {
              description: `Call ${moduleName}::${functionName}`
              // Dynamic description
            }
          });
          if (response.approved) {
            addTransactions(response.txHash || response.result || "success");
            return response.result || response.txHash;
          } else {
            throw new Error(response.error || "Transaction rejected");
          }
        }
        default: {
          throw new Error(
            `Raw transactions not supported for wallet: ${selectedWallet}`
          );
        }
      }
    } catch (error) {
      console.error("Send raw transaction error:", error);
      throw error;
    }
  };
  const signMessage = async (message, nonce = "12345", account, forceSign = false) => {
    const provider = getCurrentProvider();
    if (!provider) return;
    switch (selectedWallet) {
      case "starkey": {
        if (!walletCapabilities.signMessage) {
          throw new Error("Message signing not supported by current wallet");
        }
        if (!accounts.length && !account) return;
        if (!accounts.length && account) {
          accounts[0] = account;
        }
        if (localStorage.getItem("isSigningWallet") === "true" && !forceSign) {
          return;
        }
        localStorage.setItem("isSigningWallet", "true");
        const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
        const response = await provider.signMessage({
          message: hexMessage,
          nonce
        });
        const { publicKey, signature } = response;
        const verified = import_tweetnacl.default.sign.detached.verify(
          new TextEncoder().encode(message),
          Uint8Array.from(Buffer.from(signature.slice(2), "hex")),
          Uint8Array.from(Buffer.from(publicKey.slice(2), "hex"))
        );
        localStorage.setItem("isSigningWallet", "false");
        return __spreadProps(__spreadValues({}, response), { verified });
      }
      case "ribbit": {
        if (!walletCapabilities.signMessage) {
          throw new Error("Message signing not supported by current wallet");
        }
        if (!accounts.length && !account) return;
        if (!accounts.length && account) {
          accounts[0] = account;
        }
        if (localStorage.getItem("isSigningWallet") === "true" && !forceSign) {
          return;
        }
        localStorage.setItem("isSigningWallet", "true");
        const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
        const response = await provider.signMessage({
          message: hexMessage,
          nonce: parseInt(nonce),
          chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6")
        });
        if (response.approved && response.publicKey && response.signature) {
          const { publicKey, signature } = response;
          const verified = import_tweetnacl.default.sign.detached.verify(
            new TextEncoder().encode(message),
            Uint8Array.from(Buffer.from(signature.slice(2), "hex")),
            Uint8Array.from(Buffer.from(publicKey.slice(2), "hex"))
          );
          localStorage.setItem("isSigningWallet", "false");
          return __spreadProps(__spreadValues({}, response), { verified });
        } else {
          localStorage.setItem("isSigningWallet", "false");
          throw new Error(response.error || "Message signing rejected");
        }
      }
      default: {
        throw new Error(
          `Message signing not supported for wallet: ${selectedWallet}`
        );
      }
    }
  };
  (0, import_react.useEffect)(() => {
    if (selectedWallet === "starkey" && walletCapabilities.eventListeners) {
      const handleExtensionEvents = (event) => {
        var _a, _b, _c;
        if ((_b = (_a = event == null ? void 0 : event.data) == null ? void 0 : _a.name) == null ? void 0 : _b.startsWith("starkey-")) {
          switch ((_c = event == null ? void 0 : event.data) == null ? void 0 : _c.name) {
            case "starkey-extension-installed": {
              checkIsExtensionInstalled();
              break;
            }
            case "starkey-wallet-updated": {
              (async () => {
                const responseAcc = await supraProvider.account();
                if (responseAcc.length) {
                  setAccounts(responseAcc);
                  window.dispatchEvent(
                    new CustomEvent(WALLET_EVENTS.CONNECTED, {
                      detail: {
                        timestamp: Date.now(),
                        account: responseAcc[0]
                      }
                    })
                  );
                  await updateBalance();
                  await getNetworkData();
                } else {
                  console.log("starkey-wallet-updated: No accounts found - Resetting");
                  resetWalletData();
                }
                setLoading(false);
              })();
              break;
            }
            case "starkey-wallet-disconnected": {
              resetWalletData();
              router.push("/");
              setLoading(false);
              break;
            }
            case "starkey-window-removed": {
              setLoading(false);
              break;
            }
          }
        }
      };
      checkIsExtensionInstalled();
      window.addEventListener("message", handleExtensionEvents);
      return () => window.removeEventListener("message", handleExtensionEvents);
    }
  }, [selectedWallet, walletCapabilities, supraProvider]);
  const getAvailableWallets = () => {
    const availableWallets = [];
    Object.entries(WALLET_CONFIGS).forEach(([walletType, config]) => {
      const provider = config.provider();
      const isInstalled = !!provider;
      switch (walletType) {
        case "starkey": {
          availableWallets.push({
            type: "starkey",
            name: "Starkey Wallet",
            isInstalled,
            capabilities: config.capabilities
          });
          break;
        }
        case "ribbit": {
          availableWallets.push({
            type: "ribbit",
            name: "Ribbit Wallet",
            isInstalled,
            capabilities: config.capabilities
          });
          break;
        }
      }
    });
    return availableWallets;
  };
  const updateSelectedWallet = (walletType) => {
    setSelectedWallet(walletType);
    setWalletCapabilities(WALLET_CONFIGS[walletType].capabilities);
    setStoredWalletType(walletType);
  };
  return {
    // New wallet selection functionality
    selectedWallet,
    walletCapabilities,
    getAvailableWallets,
    // Add this new function
    // Existing interface (unchanged)
    getCurrentProvider,
    isExtensionInstalled,
    accounts,
    networkData,
    balance,
    transactions,
    selectedChainId,
    connectWallet,
    // Now accepts optional walletType parameter
    disconnectWallet,
    sendRawTransaction,
    signMessage,
    setSelectedChainId,
    // switchToChain,
    loading
    // authFetch,
    // checkAndRevalidateToken,
    // signIn,
  };
};
var useSupraMultiWallet_default = useSupraMultiWallet;

// src/components/ConnectWalletHandler.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
var RECENT_WALLET_KEY = "recent_wallet_type";
var PROFILE_CACHE_KEY = "user_profile_cache";
var PROFILE_CACHE_TIMESTAMP_KEY = "user_profile_cache_timestamp";
var CACHE_TTL = 600 * 1e3;
var WALLET_INFO = {
  starkey: {
    name: "Starkey Wallet",
    icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "img",
      {
        src: "/walletIcons/Starkey.png",
        alt: "Starkey Wallet",
        className: "w-10 h-10 rounded-full"
      }
    ),
    downloadUrl: "https://chromewebstore.google.com/detail/starkey-wallet-the-offici/hcjhpkgbmechpabifbggldplacolbkoh"
  },
  ribbit: {
    name: "Ribbit Wallet",
    icon: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "img",
      {
        src: "/walletIcons/Ribbit.jpg",
        alt: "Ribbit Wallet",
        className: "w-10 h-10 rounded-full"
      }
    ),
    downloadUrl: "https://ribbitwallet.com"
  }
};
var ConnectWalletHandler = ({
  onConnect,
  onDisconnect,
  children
}) => {
  const starKeyWalletHook = useSupraMultiWallet_default();
  const [loading, setLoading] = (0, import_react2.useState)(false);
  const [showWalletModal, setShowWalletModal] = (0, import_react2.useState)(false);
  const [userProfile, setUserProfile] = (0, import_react2.useState)(null);
  const [walletBalance, setWalletBalance] = (0, import_react2.useState)("0.00");
  const [availableWallets, setAvailableWallets] = (0, import_react2.useState)([]);
  const [recentWallet, setRecentWallet] = (0, import_react2.useState)(null);
  const [selectedWallet, setSelectedWallet] = (0, import_react2.useState)(null);
  const [hoveredWallet, setHoveredWallet] = (0, import_react2.useState)(null);
  const [connectionStage, setConnectionStage] = (0, import_react2.useState)("idle");
  const [connectionStageStartTime, setConnectionStageStartTime] = (0, import_react2.useState)(null);
  const [canClickOutside, setCanClickOutside] = (0, import_react2.useState)(false);
  const getProfileFromCache = () => {
    try {
      if (typeof window === "undefined") return null;
      const cachedData = sessionStorage.getItem(PROFILE_CACHE_KEY);
      const timestamp = sessionStorage.getItem(PROFILE_CACHE_TIMESTAMP_KEY);
      if (!cachedData || !timestamp) return null;
      const now = Date.now();
      const cacheTime = parseInt(timestamp);
      if (now - cacheTime > CACHE_TTL) {
        sessionStorage.removeItem(PROFILE_CACHE_KEY);
        sessionStorage.removeItem(PROFILE_CACHE_TIMESTAMP_KEY);
        return null;
      }
      return JSON.parse(cachedData);
    } catch (error) {
      console.error("Error reading from cache:", error);
      return null;
    }
  };
  const updateWalletBalance = async () => {
    const provider = starKeyWalletHook.getCurrentProvider();
    try {
      await new Promise((resolve) => setTimeout(resolve, 1));
      switch (starKeyWalletHook.selectedWallet) {
        case "starkey": {
          const balance = await provider.balance();
          if (balance && balance.formattedBalance) {
            setWalletBalance(balance.formattedBalance);
          }
          break;
        }
        case "ribbit": {
          const walletBalanceRequest = {
            chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"),
            resourceType: "0x1::supra_coin::SupraCoin",
            decimals: 8
          };
          try {
            const balance = await provider.getWalletBalance(walletBalanceRequest);
            const balanceStr = balance.balance;
            console.log("balance.balance", balanceStr, "balance", balance);
            const numericBalance = balanceStr;
            if (numericBalance) {
              setWalletBalance(numericBalance);
            }
          } catch (error) {
            console.error("Error fetching Ribbit message:", error);
          }
          break;
        }
      }
    } catch (error) {
      console.error("Error updating balance:", error);
    }
  };
  const connectWallet = async (walletType) => {
    if (walletType) {
      import_sonner2.toast.info(`Connecting to ${walletType}...`);
      setLoading(true);
      setSelectedWallet(walletType);
      setConnectionStage("connecting");
      try {
        const success = await starKeyWalletHook.connectWallet(walletType);
        if (success) {
          localStorage.setItem(RECENT_WALLET_KEY, walletType);
          setRecentWallet(walletType);
          if (starKeyWalletHook.accounts.length > 0) {
            onConnect == null ? void 0 : onConnect(starKeyWalletHook.accounts[0]);
          }
        }
      } catch (error) {
        console.error("Failed to connect wallet:", error);
        import_sonner2.toast.error(`Connection failed: ${error.message || "Unknown error"}`);
        setConnectionStage("idle");
      } finally {
        setLoading(false);
      }
    } else {
      handleConnectClick();
    }
  };
  const handleConnectClick = () => {
    const installedWallets = availableWallets.filter((w) => w.isInstalled);
    if (installedWallets.length === 0) {
      setShowWalletModal(true);
    } else if (installedWallets.length === 1) {
      setShowWalletModal(true);
    } else {
      setShowWalletModal(true);
    }
  };
  const handleDisconnectWallet = async () => {
    setLoading(true);
    try {
      await starKeyWalletHook.disconnectWallet();
      setUserProfile(null);
      setWalletBalance("0.00");
      onDisconnect == null ? void 0 : onDisconnect();
    } catch (error) {
      console.error("Failed to disconnect wallet:", error);
    } finally {
      setLoading(false);
    }
  };
  const getConnectionStageInfo = () => {
    const wallet = selectedWallet ? WALLET_INFO[selectedWallet] : null;
    switch (connectionStage) {
      case "connecting":
        return {
          title: `Waiting for ${(wallet == null ? void 0 : wallet.name) || "Wallet"}`,
          subtitle: "For a better experience, connect only one wallet at a time",
          buttonText: "Connecting"
        };
      case "signing":
        return {
          title: "Sign to verify",
          subtitle: "For a better experience, connect only one wallet at a time",
          buttonText: "Signing"
        };
      case "success":
        return {
          title: `Connected to ${(wallet == null ? void 0 : wallet.name.replace(" Wallet", "")) || "Wallet"}`,
          subtitle: "Welcome back to MyDApp",
          buttonText: "Connected"
        };
      case "error":
        return {
          title: "Error",
          subtitle: "Wallet connection failed. Please try again.",
          buttonText: "Close"
        };
      case "connected-not-signed":
        return {
          title: `Connected to ${(wallet == null ? void 0 : wallet.name.replace(" Wallet", "")) || "Wallet"}`,
          subtitle: "Sign-in request rejected. General access allowed, but some features may be limited.",
          buttonText: "Connected"
        };
      default:
        return null;
    }
  };
  (0, import_react2.useEffect)(() => {
    const recent = localStorage.getItem(RECENT_WALLET_KEY);
    if (recent && ["starkey", "ribbit"].includes(recent)) {
      setRecentWallet(recent);
    }
  }, []);
  (0, import_react2.useEffect)(() => {
    const checkWallets = () => {
      const wallets = starKeyWalletHook.getAvailableWallets();
      setAvailableWallets(wallets);
    };
    checkWallets();
    const interval = setInterval(checkWallets, 2e3);
    const timeout = setTimeout(() => clearInterval(interval), 3e4);
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);
  (0, import_react2.useEffect)(() => {
    if (starKeyWalletHook.accounts.length > 0) {
      updateWalletBalance();
    }
  }, [starKeyWalletHook.accounts, starKeyWalletHook.selectedWallet]);
  (0, import_react2.useEffect)(() => {
    const handlePresignedState = () => {
      setConnectionStage(() => "signing");
    };
    const handlePostsignedState = () => {
      setConnectionStage("success");
      setTimeout(() => {
        setConnectionStage("idle");
        setShowWalletModal(false);
        updateWalletBalance();
      }, 2500);
    };
    const handleWalletError = () => {
      if (connectionStage == "signing") {
        setConnectionStage(() => "connected-not-signed");
      } else {
        setConnectionStage(() => "error");
      }
      setTimeout(() => {
        setShowWalletModal(false);
        setSelectedWallet(null);
        setConnectionStage("idle");
        setLoading(false);
        import_sonner2.toast.info("Modal closing due to wallet-error (delayed)");
      }, 2500);
    };
    const handleStarkeyEvents = (event) => {
      var _a, _b, _c;
      if ((_b = (_a = event == null ? void 0 : event.data) == null ? void 0 : _a.name) == null ? void 0 : _b.startsWith("starkey-")) {
        switch ((_c = event == null ? void 0 : event.data) == null ? void 0 : _c.name) {
          case "starkey-wallet-updated":
          case "starkey-wallet-connected":
            setTimeout(updateWalletBalance, 1);
            break;
          case "starkey-wallet-disconnected":
            setWalletBalance("0.00");
            break;
        }
      }
    };
    window.addEventListener("presigned-state", handlePresignedState);
    window.addEventListener("postsigned-state", handlePostsignedState);
    window.addEventListener("wallet-error", handleWalletError);
    window.addEventListener("message", handleStarkeyEvents);
    return () => {
      window.removeEventListener("presigned-state", handlePresignedState);
      window.removeEventListener("postsigned-state", handlePostsignedState);
      window.removeEventListener("wallet-error", handleWalletError);
      window.removeEventListener("message", handleStarkeyEvents);
    };
  }, [connectionStage]);
  (0, import_react2.useEffect)(() => {
    const handleProfileUpdated = (event) => {
      const { address, username, profileImage } = event.detail;
      if (starKeyWalletHook.accounts[0] === address) {
        setUserProfile({ address, username, profileImage });
      }
    };
    window.addEventListener("profile-updated", handleProfileUpdated);
    return () => {
      window.removeEventListener("profile-updated", handleProfileUpdated);
    };
  }, [starKeyWalletHook.accounts]);
  (0, import_react2.useEffect)(() => {
    if (starKeyWalletHook.accounts.length > 0) {
      const balanceInterval = setInterval(updateWalletBalance, 3e4);
      return () => clearInterval(balanceInterval);
    }
  }, [starKeyWalletHook.accounts]);
  (0, import_react2.useEffect)(() => {
    if (connectionStage === "connecting" || connectionStage === "signing") {
      setConnectionStageStartTime(Date.now());
      setCanClickOutside(false);
      const timer = setTimeout(() => {
        setCanClickOutside(true);
      }, 2e3);
      return () => clearTimeout(timer);
    } else {
      setConnectionStageStartTime(null);
      setCanClickOutside(false);
    }
  }, [connectionStage]);
  const handleModalClose = (open) => {
    if (!open) {
      import_sonner2.toast.info(`Attempting to close modal. Stage: ${connectionStage}, CanClickOutside: ${canClickOutside}`);
      if (connectionStage === "idle" || connectionStage === "success" || connectionStage === "connected-not-signed" || connectionStage === "error" || canClickOutside && (connectionStage === "connecting" || connectionStage === "signing")) {
        setShowWalletModal(false);
        setSelectedWallet(null);
        setLoading(false);
        setCanClickOutside(false);
        setConnectionStageStartTime(null);
        setTimeout(() => {
          setConnectionStage("idle");
        }, 100);
      } else {
        import_sonner2.toast.warning("Modal close prevented (debugging)");
      }
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    children({
      isConnected: starKeyWalletHook.accounts.length > 0,
      accounts: starKeyWalletHook.accounts,
      loading: loading || starKeyWalletHook.loading,
      balance: walletBalance,
      userProfile,
      handleConnect: handleConnectClick,
      handleDisconnect: handleDisconnectWallet
    }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      Dialog,
      {
        open: showWalletModal,
        onOpenChange: handleModalClose,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_visually_hidden.VisuallyHidden, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DialogTitle, { children: "Select a wallet" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_react_visually_hidden.VisuallyHidden, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DialogDescription, { children: "Select a wallet to connect to MyDApp" }) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
            DialogContent,
            {
              onInteractOutside: (e) => {
                import_sonner2.toast.warning("Interaction outside modal content detected");
              },
              className: "z-[100] px-4 py-6 w-[90%] mx-auto max-w-sm bg-gradient-to-br from-brand-dark via-gray-900 to-brand-dark border border-brand-dark sm:rounded-3xl rounded-3xl",
              children: [
                canClickOutside && (connectionStage === "connecting" || connectionStage === "signing") && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "absolute top-4 right-4", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.X, { className: "h-5 w-5" }) }),
                /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "", children: connectionStage === "idle" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-center text-sm text-brand-light/75 mb-6 text-white", children: "Select Wallet" }),
                  /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "space-y-3", children: availableWallets.map((wallet) => {
                    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-full relative", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
                      import_framer_motion.motion.button,
                      {
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { duration: 0.05, ease: "easeInOut" },
                        onClick: () => {
                          import_sonner2.toast.info(`Clicked wallet: ${wallet.type}`);
                          wallet.isInstalled ? connectWallet(wallet.type) : window.open(WALLET_INFO[wallet.type].downloadUrl, "_blank");
                        },
                        type: "button",
                        disabled: loading && wallet.isInstalled,
                        onMouseEnter: () => setHoveredWallet(wallet.type),
                        onMouseLeave: () => setHoveredWallet(null),
                        className: "w-full px-4 py-2 rounded-2xl border border-gray-950/60 hover:border-gray-800/80 bg-gray-950/20 hover:bg-gray-900/40 transition-all duration-300 flex items-center gap-4 group",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex-shrink-0", children: WALLET_INFO[wallet.type].icon }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "flex-1 text-left", children: [
                            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "font-medium text-white", children: WALLET_INFO[wallet.type].name }),
                            !wallet.isInstalled && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-sm text-gray-400", children: "Not installed - Click to download" })
                          ] }),
                          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "flex-shrink-0", children: recentWallet === wallet.type && wallet.isInstalled ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "bg-gray-800/60 text-gray-300 text-xs px-3 py-1 rounded-full border border-gray-700/40", children: "Recent" }) : wallet.isInstalled ? loading && wallet.type === selectedWallet ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Loader2, { className: "h-4 w-4 animate-spin text-gray-400" }) : hoveredWallet === wallet.type && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "text-gray-400 text-sm font-medium", children: "Connect" }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ExternalLink, { className: "h-4 w-4 text-gray-500" }) })
                        ]
                      }
                    ) }, wallet.type);
                  }) })
                ] }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-full text-center py-8", children: (() => {
                  const stageInfo = getConnectionStageInfo();
                  const wallet = selectedWallet ? WALLET_INFO[selectedWallet] : null;
                  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "relative flex justify-center mb-6", children: connectionStage === "success" || connectionStage === "connected-not-signed" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-20 h-20 rounded-full border-4 border-green-500 flex items-center justify-center", children: wallet && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-12 h-12 flex items-center justify-center", children: wallet.icon }) }) : connectionStage === "error" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-20 h-20 rounded-full border-4 border-red-500 flex items-center justify-center", children: wallet && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-12 h-12 flex items-center justify-center", children: wallet.icon }) }) : /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "relative", children: [
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-20 h-20 rounded-full border-4 border-gray-600 border-t-gray-400 animate-spin" }),
                      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "absolute inset-0 flex items-center justify-center", children: wallet && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "w-12 h-12 flex items-center justify-center", children: wallet.icon }) })
                    ] }) }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "text-lg font-semibold text-white mb-2", children: stageInfo == null ? void 0 : stageInfo.title }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "text-sm text-gray-400 mb-6", children: stageInfo == null ? void 0 : stageInfo.subtitle }),
                    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
                      Button,
                      {
                        disabled: true,
                        className: "w-full bg-gray-700 text-gray-400 cursor-not-allowed rounded-2xl py-3",
                        children: stageInfo == null ? void 0 : stageInfo.buttonText
                      }
                    )
                  ] });
                })() }) })
              ]
            }
          )
        ]
      }
    )
  ] });
};

// src/hooks/useSupraMultiWallet.ts
var import_react3 = require("react");
var import_tweetnacl2 = __toESM(require("tweetnacl"));
var import_navigation2 = require("next/navigation");
var import_sonner3 = require("sonner");
var import_ribbit_wallet_connect2 = require("ribbit-wallet-connect");
var WALLET_CONFIGS2 = {
  starkey: {
    capabilities: {
      signMessage: true,
      accountSwitching: true,
      networkSwitching: true,
      rawTransactions: true,
      eventListeners: true,
      tokenRevalidation: true
    },
    provider: () => {
      var _a;
      return typeof window !== "undefined" && ((_a = window == null ? void 0 : window.starkey) == null ? void 0 : _a.supra);
    }
  },
  ribbit: {
    capabilities: {
      signMessage: true,
      accountSwitching: false,
      // Ribbit doesn't support account switching
      networkSwitching: false,
      // Ribbit network switching happens in-app
      rawTransactions: true,
      eventListeners: false,
      tokenRevalidation: false
      // Ribbit doesn't support token revalidation
    },
    provider: () => (0, import_ribbit_wallet_connect2.initSdk)()
  }
};
var WALLET_EVENTS2 = {
  CONNECTED: "wallet-connected",
  PRESIGNED_STATE: "presigned-state",
  POSTSIGNED_STATE: "postsigned-state",
  ERROR: "wallet-error"
};
var getCookie2 = (name) => {
  if (typeof document === "undefined") return null;
  const match = document.cookie.split("; ").find((r) => r.startsWith(name + "="));
  return match ? decodeURIComponent(match.split("=").slice(1).join("=")) : null;
};
var STORAGE_KEY2 = "multiwallet.selectedWallet";
var setStoredWalletType2 = (walletType) => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.setItem(STORAGE_KEY2, walletType);
      return;
    }
  } catch (e) {
    console.warn("localStorage not available");
  }
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      sessionStorage.setItem(STORAGE_KEY2, walletType);
      return;
    }
  } catch (e) {
    console.warn("sessionStorage not available");
  }
  try {
    if (typeof document !== "undefined") {
      document.cookie = `${STORAGE_KEY2}=${walletType}; path=/; max-age=${60 * 60 * 24 * 30}; SameSite=Lax`;
      return;
    }
  } catch (e) {
    console.warn("cookies not available");
  }
};
var getStoredWalletType2 = () => {
  if (typeof window === "undefined") return "starkey";
  try {
    if (window.localStorage) {
      const stored = localStorage.getItem(STORAGE_KEY2);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("localStorage read failed");
  }
  try {
    if (window.sessionStorage) {
      const stored = sessionStorage.getItem(STORAGE_KEY2);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("sessionStorage read failed");
  }
  try {
    if (typeof document !== "undefined") {
      const stored = getCookie2(STORAGE_KEY2);
      if (stored && ["starkey", "ribbit"].includes(stored)) {
        return stored;
      }
    }
  } catch (e) {
    console.warn("cookie read failed");
  }
  return "starkey";
};
var clearStoredWalletType2 = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      localStorage.removeItem(STORAGE_KEY2);
    }
  } catch (e) {
  }
  try {
    if (typeof window !== "undefined" && window.sessionStorage) {
      sessionStorage.removeItem(STORAGE_KEY2);
    }
  } catch (e) {
  }
  try {
    if (typeof document !== "undefined") {
      document.cookie = `${STORAGE_KEY2}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
    }
  } catch (e) {
  }
};
var useSupraMultiWallet2 = () => {
  const router = (0, import_navigation2.useRouter)();
  const [selectedWallet, setSelectedWallet] = (0, import_react3.useState)("starkey");
  const [walletCapabilities, setWalletCapabilities] = (0, import_react3.useState)(
    WALLET_CONFIGS2["starkey"].capabilities
  );
  (0, import_react3.useEffect)(() => {
    const stored = getStoredWalletType2();
    if (stored !== "starkey") {
      setSelectedWallet(stored);
      setWalletCapabilities(WALLET_CONFIGS2[stored].capabilities);
    }
  }, []);
  const [supraProvider, setSupraProvider] = (0, import_react3.useState)(
    WALLET_CONFIGS2.starkey.provider()
  );
  const [ribbitProvider, setRibbitProvider] = (0, import_react3.useState)(
    WALLET_CONFIGS2.ribbit.provider()
  );
  const [isExtensionInstalled, setIsExtensionInstalled] = (0, import_react3.useState)(false);
  const [accounts, setAccounts] = (0, import_react3.useState)([]);
  const [networkData, setNetworkData] = (0, import_react3.useState)();
  const [balance, setBalance] = (0, import_react3.useState)("");
  const [loading, setLoading] = (0, import_react3.useState)(false);
  const [justRequestedRelative, setJustRequestedRelative] = (0, import_react3.useState)(false);
  const [transactions, setTransactions] = (0, import_react3.useState)([]);
  const [selectedChainId, setSelectedChainId] = (0, import_react3.useState)("");
  const addTransactions = (hash) => {
    setTransactions((prev) => [{ hash }, ...prev]);
  };
  const getCurrentProvider = () => {
    switch (selectedWallet) {
      case "starkey": {
        return supraProvider;
      }
      case "ribbit": {
        return ribbitProvider;
      }
      default: {
        return supraProvider;
      }
    }
  };
  const checkExtensionInstalled = async () => {
    switch (selectedWallet) {
      case "starkey": {
        const provider = WALLET_CONFIGS2.starkey.provider();
        setSupraProvider(provider);
        setIsExtensionInstalled(!!provider);
        return !!provider;
      }
      case "ribbit": {
        const provider = WALLET_CONFIGS2.ribbit.provider();
        if (!provider) {
          setRibbitProvider(null);
          setIsExtensionInstalled(false);
          return false;
        }
        try {
          setRibbitProvider(provider);
          setIsExtensionInstalled(true);
          return true;
        } catch (error) {
          console.error("Error checking Ribbit wallet readiness:", error);
          setRibbitProvider(null);
          setIsExtensionInstalled(false);
          return false;
        }
      }
      default: {
        return false;
      }
    }
  };
  (0, import_react3.useEffect)(() => {
    checkExtensionInstalled();
    if (isExtensionInstalled) {
      updateAccounts();
    }
  }, [selectedWallet, isExtensionInstalled]);
  (0, import_react3.useEffect)(() => {
    const checkExtension = async () => {
      return await checkExtensionInstalled();
    };
    checkExtension().then((isInstalled) => {
      if (isInstalled && selectedWallet === "ribbit") {
        updateAccounts();
      }
    });
    const intv = setInterval(async () => {
      const isInstalled = await checkExtension();
      if (isInstalled) {
        clearInterval(intv);
        if (selectedWallet === "ribbit") {
          updateAccounts();
        }
      }
    }, 1e3);
    setTimeout(() => {
      clearInterval(intv);
    }, 5e3);
    return () => clearInterval(intv);
  }, [selectedWallet]);
  const checkIsExtensionInstalled = () => {
    const intervalId = setInterval(async () => {
      const isInstalled = await checkExtensionInstalled();
      if (isInstalled) {
        clearInterval(intervalId);
        updateAccounts();
      }
    }, 500);
    setTimeout(() => clearInterval(intervalId), 5e3);
  };
  const updateAccounts = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          const responseAcc = await provider.account();
          setAccounts(responseAcc.length > 0 ? responseAcc : []);
          if (responseAcc.length > 0) {
            localStorage.setItem("starkey.accounts.0", responseAcc[0]);
          }
          await updateBalance();
          await getNetworkData();
          break;
        }
        case "ribbit": {
          const wallet = provider.getWalletInfo();
          if (wallet == null ? void 0 : wallet.connected) {
            setAccounts([wallet.walletAddress]);
            await updateBalance();
          } else {
            setAccounts([]);
          }
          break;
        }
        default: {
          setAccounts([]);
          break;
        }
      }
    } catch (error) {
      console.error("updateAccounts error:", error);
      setAccounts([]);
      switch (selectedWallet) {
        case "starkey": {
          localStorage.removeItem("starkey.accounts.0");
          break;
        }
        case "ribbit": {
          break;
        }
      }
    }
  };
  const updateBalance = async () => {
    const provider = getCurrentProvider();
    if (!provider || !accounts.length) {
      setBalance("");
      return;
    }
    try {
      switch (selectedWallet) {
        case "starkey": {
          const balance2 = await provider.balance();
          if (balance2) {
            setBalance(`${balance2.formattedBalance} ${balance2.displayUnit}`);
          }
          break;
        }
        case "ribbit": {
          const walletBalanceRequest = {
            chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"),
            resourceType: "0x1::supra_coin::SupraCoin",
            decimals: 8
          };
          const balanceStr = await provider.getWalletBalance(
            walletBalanceRequest
          );
          console.log("Ribbit raw balance response:", balanceStr);
          setBalance(`${(balanceStr == null ? void 0 : balanceStr.balance) || 0} SUPRA`);
          break;
        }
        default: {
          setBalance("");
          break;
        }
      }
    } catch (error) {
      console.error("Error updating balance:", error);
      setBalance("");
    }
  };
  const getNetworkData = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          const data = await provider.getChainId();
          setNetworkData(data || {});
          return data;
        }
        case "ribbit": {
          const chainId = parseInt(
            process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
          );
          const mockNetworkData = { chainId: chainId.toString() };
          setNetworkData(mockNetworkData);
          return mockNetworkData;
        }
        default: {
          setNetworkData({});
          return {};
        }
      }
    } catch (error) {
      console.error("Error getting network data:", error);
      setNetworkData({});
      return {};
    }
  };
  const connectWallet = async (walletType) => {
    if (walletType) {
      updateSelectedWallet(walletType);
    }
    const provider = walletType ? WALLET_CONFIGS2[walletType].provider() : getCurrentProvider();
    if (!provider) {
      (0, import_sonner3.toast)("Extension not installed", {
        description: `Please install the ${walletType || selectedWallet} extension`
      });
      return false;
    }
    setLoading(true);
    try {
      switch (walletType || selectedWallet) {
        case "starkey": {
          await provider.connect();
          console.log("Wallet connection approved");
          await updateAccounts();
          const responseAcc = await provider.account();
          if (responseAcc.length == 0) {
            throw new Error("No account found");
          }
          if (responseAcc.length) {
            setAccounts(responseAcc);
            localStorage.setItem("isSigningWallet", "false");
            localStorage.setItem("starkey.accounts.0", responseAcc[0]);
            window.dispatchEvent(
              new CustomEvent(WALLET_EVENTS2.PRESIGNED_STATE, {
                detail: {
                  timestamp: Date.now(),
                  account: accounts[0]
                }
              })
            );
            window.dispatchEvent(
              new CustomEvent(WALLET_EVENTS2.CONNECTED, {
                detail: {
                  timestamp: Date.now(),
                  account: responseAcc[0],
                  wallet: "starkey"
                }
              })
            );
            try {
              const message = "To verify your account, please sign this message.";
              const nonce = "12345";
              const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
              console.log("Signature request initiated");
              const signatureResponse = await provider.signMessage({
                message: hexMessage,
                nonce
              });
              if (signatureResponse) {
                console.log("Signature approved");
                window.dispatchEvent(
                  new CustomEvent(WALLET_EVENTS2.POSTSIGNED_STATE, {
                    detail: {
                      timestamp: Date.now(),
                      account: responseAcc[0]
                    }
                  })
                );
              }
            } catch (signError) {
              console.error("Signing failed", signError);
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS2.ERROR, {
                  detail: {
                    timestamp: Date.now(),
                    error: signError
                  }
                })
              );
              throw signError;
            }
          }
          break;
        }
        case "ribbit": {
          const dappMetadata = {
            name: "multiwallet",
            description: "NFT Marketplace and Lootbox Platform",
            logo: window.location.origin + "/favicon.ico",
            url: window.location.origin
          };
          const response = await provider.connectToWallet(
            dappMetadata
          );
          if (response == null ? void 0 : response.connected) {
            console.log("Wallet connection approved");
          }
          if (response.walletAddress == null) {
            throw new Error("No account found");
          }
          if (response == null ? void 0 : response.connected) {
            await updateAccounts();
            if (response.walletAddress) {
              setAccounts([response.walletAddress]);
              localStorage.setItem("isSigningWallet", "false");
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS2.PRESIGNED_STATE, {
                  detail: {
                    timestamp: Date.now(),
                    account: response.walletAddress
                  }
                })
              );
              window.dispatchEvent(
                new CustomEvent(WALLET_EVENTS2.CONNECTED, {
                  detail: {
                    timestamp: Date.now(),
                    account: response.walletAddress,
                    wallet: "ribbit"
                  }
                })
              );
              try {
                const message = "To verify your account, please sign this message.";
                const nonce = "12345";
                const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
                console.log("Signature request initiated");
                const signatureResponse = await provider.signMessage({
                  message: hexMessage,
                  nonce: parseInt(nonce),
                  chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6")
                });
                if (signatureResponse && signatureResponse.approved) {
                  console.log("Signature approved");
                  window.dispatchEvent(
                    new CustomEvent(WALLET_EVENTS2.POSTSIGNED_STATE, {
                      detail: {
                        timestamp: Date.now(),
                        account: response.walletAddress
                      }
                    })
                  );
                } else {
                  throw new Error(signatureResponse.error || "Signing failed");
                }
              } catch (signError) {
                console.error("Signing failed", signError);
                window.dispatchEvent(
                  new CustomEvent(WALLET_EVENTS2.ERROR, {
                    detail: {
                      timestamp: Date.now(),
                      error: signError
                    }
                  })
                );
                throw signError;
              }
            }
          } else {
            throw new Error("Connection rejected");
          }
          break;
        }
        default: {
          throw new Error(
            `Unsupported wallet: ${walletType || selectedWallet}`
          );
        }
      }
      return true;
    } catch (error) {
      console.error("Connect error:", error);
      window.dispatchEvent(
        new CustomEvent(WALLET_EVENTS2.ERROR, {
          detail: {
            timestamp: Date.now(),
            error
          }
        })
      );
      return false;
    } finally {
      setLoading(false);
    }
  };
  const disconnectWallet = async () => {
    const provider = getCurrentProvider();
    if (!provider) return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          await provider.disconnect();
          break;
        }
        case "ribbit": {
          await provider.disconnect();
          break;
        }
      }
      resetWalletData();
      clearStoredWalletType2();
      router.push("/");
    } catch (error) {
      console.error("Disconnect error:", error);
      resetWalletData();
      clearStoredWalletType2();
    }
  };
  const resetWalletData = () => {
    setAccounts([]);
    setBalance("");
    setNetworkData({});
    switch (selectedWallet) {
      case "starkey": {
        localStorage.setItem("isSigningWallet", "false");
        localStorage.removeItem("starkey.accounts.0");
        break;
      }
      case "ribbit": {
        break;
      }
    }
  };
  const getSequenceNumber = async (address) => {
    const data = await fetch(
      `https://rpc-testnet.supra.com/rpc/v1/accounts/${address}`
    );
    if (!data.ok) {
      throw new Error(`Failed to fetch sequence number for ${address}`);
    }
    const accountData = await data.json();
    return accountData.sequence_number;
  };
  const sendRawTransaction = async (moduleAddress, moduleName, functionName, params, runTimeParams = [], txExpiryTime = Math.ceil(Date.now() / 1e3) + 3e3) => {
    const provider = getCurrentProvider();
    if (!provider || !accounts.length || !moduleAddress || !moduleName || !functionName)
      return;
    try {
      switch (selectedWallet) {
        case "starkey": {
          if (!walletCapabilities.rawTransactions) {
            throw new Error("Raw transactions not supported by current wallet");
          }
          let networkData2 = await getNetworkData();
          if (networkData2.chainId !== process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID) {
            setSelectedChainId(
              () => process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
            );
            await provider.changeNetwork({
              chainId: process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6"
            });
          }
          const rawTxPayload = [
            accounts[0],
            0,
            // sequence number
            moduleAddress,
            moduleName,
            functionName,
            runTimeParams,
            params,
            {}
          ];
          const data = await provider.createRawTransactionData(rawTxPayload);
          const txHash = await provider.sendTransaction({
            data,
            from: accounts[0],
            to: moduleAddress,
            chainId: process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6",
            value: ""
          });
          addTransactions(txHash || "failed");
          return txHash;
        }
        case "ribbit": {
          if (!walletCapabilities.rawTransactions) {
            throw new Error("Raw transactions not supported by current wallet");
          }
          let chainId = import_ribbit_wallet_connect2.SupraChainId.TESTNET;
          if (process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID == "6") {
            chainId = import_ribbit_wallet_connect2.SupraChainId.TESTNET;
          } else if (process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID == "8") {
            chainId = import_ribbit_wallet_connect2.SupraChainId.MAINNET;
          }
          const rawTxnRequest = {
            sender: accounts[0],
            // Use actual sender address
            moduleAddress,
            // Use provided module address
            moduleName,
            // Use provided module name
            functionName,
            // Use provided function name
            typeArgs: runTimeParams,
            // Use converted runtime parameters
            args: params || [],
            // Use provided parameters
            chainId
          };
          const rawTxnBase64 = await provider.createRawTransactionBuffer(rawTxnRequest);
          const response = await provider.signAndSendRawTransaction({
            rawTxn: rawTxnBase64,
            chainId,
            meta: {
              description: `Call ${moduleName}::${functionName}`
              // Dynamic description
            }
          });
          if (response.approved) {
            addTransactions(response.txHash || response.result || "success");
            return response.result || response.txHash;
          } else {
            throw new Error(response.error || "Transaction rejected");
          }
        }
        default: {
          throw new Error(
            `Raw transactions not supported for wallet: ${selectedWallet}`
          );
        }
      }
    } catch (error) {
      console.error("Send raw transaction error:", error);
      throw error;
    }
  };
  const signMessage = async (message, nonce = "12345", account, forceSign = false) => {
    const provider = getCurrentProvider();
    if (!provider) return;
    switch (selectedWallet) {
      case "starkey": {
        if (!walletCapabilities.signMessage) {
          throw new Error("Message signing not supported by current wallet");
        }
        if (!accounts.length && !account) return;
        if (!accounts.length && account) {
          accounts[0] = account;
        }
        if (localStorage.getItem("isSigningWallet") === "true" && !forceSign) {
          return;
        }
        localStorage.setItem("isSigningWallet", "true");
        const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
        const response = await provider.signMessage({
          message: hexMessage,
          nonce
        });
        const { publicKey, signature } = response;
        const verified = import_tweetnacl2.default.sign.detached.verify(
          new TextEncoder().encode(message),
          Uint8Array.from(Buffer.from(signature.slice(2), "hex")),
          Uint8Array.from(Buffer.from(publicKey.slice(2), "hex"))
        );
        localStorage.setItem("isSigningWallet", "false");
        return __spreadProps(__spreadValues({}, response), { verified });
      }
      case "ribbit": {
        if (!walletCapabilities.signMessage) {
          throw new Error("Message signing not supported by current wallet");
        }
        if (!accounts.length && !account) return;
        if (!accounts.length && account) {
          accounts[0] = account;
        }
        if (localStorage.getItem("isSigningWallet") === "true" && !forceSign) {
          return;
        }
        localStorage.setItem("isSigningWallet", "true");
        const hexMessage = "0x" + Buffer.from(message, "utf8").toString("hex");
        const response = await provider.signMessage({
          message: hexMessage,
          nonce: parseInt(nonce),
          chainId: parseInt(process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID || "6")
        });
        if (response.approved && response.publicKey && response.signature) {
          const { publicKey, signature } = response;
          const verified = import_tweetnacl2.default.sign.detached.verify(
            new TextEncoder().encode(message),
            Uint8Array.from(Buffer.from(signature.slice(2), "hex")),
            Uint8Array.from(Buffer.from(publicKey.slice(2), "hex"))
          );
          localStorage.setItem("isSigningWallet", "false");
          return __spreadProps(__spreadValues({}, response), { verified });
        } else {
          localStorage.setItem("isSigningWallet", "false");
          throw new Error(response.error || "Message signing rejected");
        }
      }
      default: {
        throw new Error(
          `Message signing not supported for wallet: ${selectedWallet}`
        );
      }
    }
  };
  (0, import_react3.useEffect)(() => {
    if (selectedWallet === "starkey" && walletCapabilities.eventListeners) {
      const handleExtensionEvents = (event) => {
        var _a, _b, _c;
        if ((_b = (_a = event == null ? void 0 : event.data) == null ? void 0 : _a.name) == null ? void 0 : _b.startsWith("starkey-")) {
          switch ((_c = event == null ? void 0 : event.data) == null ? void 0 : _c.name) {
            case "starkey-extension-installed": {
              checkIsExtensionInstalled();
              break;
            }
            case "starkey-wallet-updated": {
              (async () => {
                const responseAcc = await supraProvider.account();
                if (responseAcc.length) {
                  setAccounts(responseAcc);
                  window.dispatchEvent(
                    new CustomEvent(WALLET_EVENTS2.CONNECTED, {
                      detail: {
                        timestamp: Date.now(),
                        account: responseAcc[0]
                      }
                    })
                  );
                  await updateBalance();
                  await getNetworkData();
                } else {
                  console.log("starkey-wallet-updated: No accounts found - Resetting");
                  resetWalletData();
                }
                setLoading(false);
              })();
              break;
            }
            case "starkey-wallet-disconnected": {
              resetWalletData();
              router.push("/");
              setLoading(false);
              break;
            }
            case "starkey-window-removed": {
              setLoading(false);
              break;
            }
          }
        }
      };
      checkIsExtensionInstalled();
      window.addEventListener("message", handleExtensionEvents);
      return () => window.removeEventListener("message", handleExtensionEvents);
    }
  }, [selectedWallet, walletCapabilities, supraProvider]);
  const getAvailableWallets = () => {
    const availableWallets = [];
    Object.entries(WALLET_CONFIGS2).forEach(([walletType, config]) => {
      const provider = config.provider();
      const isInstalled = !!provider;
      switch (walletType) {
        case "starkey": {
          availableWallets.push({
            type: "starkey",
            name: "Starkey Wallet",
            isInstalled,
            capabilities: config.capabilities
          });
          break;
        }
        case "ribbit": {
          availableWallets.push({
            type: "ribbit",
            name: "Ribbit Wallet",
            isInstalled,
            capabilities: config.capabilities
          });
          break;
        }
      }
    });
    return availableWallets;
  };
  const updateSelectedWallet = (walletType) => {
    setSelectedWallet(walletType);
    setWalletCapabilities(WALLET_CONFIGS2[walletType].capabilities);
    setStoredWalletType2(walletType);
  };
  return {
    // New wallet selection functionality
    selectedWallet,
    walletCapabilities,
    getAvailableWallets,
    // Add this new function
    // Existing interface (unchanged)
    getCurrentProvider,
    isExtensionInstalled,
    accounts,
    networkData,
    balance,
    transactions,
    selectedChainId,
    connectWallet,
    // Now accepts optional walletType parameter
    disconnectWallet,
    sendRawTransaction,
    signMessage,
    setSelectedChainId,
    // switchToChain,
    loading
    // authFetch,
    // checkAndRevalidateToken,
    // signIn,
  };
};
var useSupraMultiWallet_default2 = useSupraMultiWallet2;

// src/hooks/useConversionUtils.ts
var import_react4 = require("react");
var import_supra_l1_sdk_core = require("supra-l1-sdk-core");

// src/lib/abis/supra_account.ts
var supraAccountABI = {
  address: "0x1",
  name: "supra_account",
  friends: [
    "0x1::genesis",
    "0x1::resource_account",
    "0x1::transaction_fee",
    "0x1::transaction_validation"
  ],
  exposed_functions: [
    {
      name: "assert_account_exists",
      visibility: "public",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["address"],
      return: []
    },
    {
      name: "assert_account_is_registered_for_apt",
      visibility: "public",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["address"],
      return: []
    },
    {
      name: "assert_account_is_registered_for_supra",
      visibility: "public",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["address"],
      return: []
    },
    {
      name: "batch_transfer",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [],
      params: ["&signer", "vector<address>", "vector<u64>"],
      return: []
    },
    {
      name: "batch_transfer_coins",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [{ constraints: [] }],
      params: ["&signer", "vector<address>", "vector<u64>"],
      return: []
    },
    {
      name: "burn_from_fungible_store",
      visibility: "friend",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["&0x1::fungible_asset::BurnRef", "address", "u64"],
      return: []
    },
    {
      name: "can_receive_direct_coin_transfers",
      visibility: "public",
      is_entry: false,
      is_view: true,
      generic_type_params: [],
      params: ["address"],
      return: ["bool"]
    },
    {
      name: "create_account",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [],
      params: ["address"],
      return: []
    },
    {
      name: "deposit_coins",
      visibility: "public",
      is_entry: false,
      is_view: false,
      generic_type_params: [{ constraints: [] }],
      params: ["address", "0x1::coin::Coin<T0>"],
      return: []
    },
    {
      name: "is_fungible_balance_at_least",
      visibility: "friend",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["address", "u64"],
      return: ["bool"]
    },
    {
      name: "register_supra",
      visibility: "friend",
      is_entry: false,
      is_view: false,
      generic_type_params: [],
      params: ["&signer"],
      return: []
    },
    {
      name: "set_allow_direct_coin_transfers",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [],
      params: ["&signer", "bool"],
      return: []
    },
    {
      name: "transfer",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [],
      params: ["&signer", "address", "u64"],
      return: []
    },
    {
      name: "transfer_coins",
      visibility: "public",
      is_entry: true,
      is_view: false,
      generic_type_params: [{ constraints: [] }],
      params: ["&signer", "address", "u64"],
      return: []
    }
  ],
  structs: [
    {
      name: "DirectCoinTransferConfigUpdated",
      is_native: false,
      abilities: ["drop", "store"],
      generic_type_params: [],
      fields: [
        { name: "account", type: "address" },
        { name: "new_allow_direct_transfers", type: "bool" }
      ]
    },
    {
      name: "DirectCoinTransferConfigUpdatedEvent",
      is_native: false,
      abilities: ["drop", "store"],
      generic_type_params: [],
      fields: [{ name: "new_allow_direct_transfers", type: "bool" }]
    },
    {
      name: "DirectTransferConfig",
      is_native: false,
      abilities: ["key"],
      generic_type_params: [],
      fields: [
        { name: "allow_arbitrary_coin_transfers", type: "bool" },
        {
          name: "update_coin_transfer_events",
          type: "0x1::event::EventHandle<0x1::supra_account::DirectCoinTransferConfigUpdatedEvent>"
        }
      ]
    }
  ]
};

// src/lib/utils.ts
var import_clsx2 = require("clsx");
var import_tailwind_merge2 = require("tailwind-merge");
function cn2(...inputs) {
  return (0, import_tailwind_merge2.twMerge)((0, import_clsx2.clsx)(inputs));
}
function standardizeAddress(address) {
  let cleanAddress = address.replace(/^0x/, "");
  if (cleanAddress.length < 64) {
    cleanAddress = cleanAddress.padStart(64, "0");
  }
  if (cleanAddress.length > 64) {
    throw new Error(`Address ${address} is not a valid address`);
  }
  return `0x${cleanAddress}`;
}

// src/lib/abiStorage.ts
var abiStorage = {
  [standardizeAddress("0x1")]: {
    supra_account: supraAccountABI
  }
};
function getStoredABI(moduleAddress, moduleName) {
  var _a;
  const standardizedAddress = standardizeAddress(moduleAddress);
  const normalizedName = moduleName;
  if ((_a = abiStorage[standardizedAddress]) == null ? void 0 : _a[normalizedName]) {
    return abiStorage[standardizedAddress][normalizedName];
  }
  return null;
}

// src/hooks/useConversionUtils.ts
var useConversionUtils = () => {
  const stringToUint8Array = (0, import_react4.useCallback)((humanReadableStr) => {
    return import_supra_l1_sdk_core.BCS.bcsToBytes(new import_supra_l1_sdk_core.TxnBuilderTypes.Identifier(humanReadableStr));
  }, []);
  const serializeString = (0, import_react4.useCallback)((humanReadableStr) => {
    return import_supra_l1_sdk_core.BCS.bcsSerializeStr(humanReadableStr);
  }, []);
  const addressToUint8Array = (0, import_react4.useCallback)((cryptoAddress) => {
    return import_supra_l1_sdk_core.BCS.bcsToBytes(import_supra_l1_sdk_core.TxnBuilderTypes.AccountAddress.fromHex(cryptoAddress));
  }, []);
  const deserializeString = (uint8Array) => {
    return import_supra_l1_sdk_core.BCS.bcsSerializeStr(uint8Array);
  };
  const deserializeVector = (uint8Array) => {
    const deserializer = new import_supra_l1_sdk_core.BCS.Deserializer(uint8Array);
    return import_supra_l1_sdk_core.BCS.deserializeVector(deserializer, import_supra_l1_sdk_core.BCS.bcsSerializeU8);
  };
  const serializeUint8 = (0, import_react4.useCallback)((value) => {
    const num = typeof value === "string" ? parseInt(value, 10) : value;
    if (num < 0 || num > 255) {
      throw new Error(`u8 value out of range: ${num}`);
    }
    return import_supra_l1_sdk_core.BCS.bcsSerializeU8(num);
  }, []);
  const serializeUint16 = (0, import_react4.useCallback)((value) => {
    let num;
    if (typeof value === "string") {
      num = parseInt(value, 10);
    } else if (typeof value === "bigint") {
      num = Number(value);
    } else {
      num = value;
    }
    if (num < 0 || num > 65535) {
      throw new Error(`u16 value out of range: ${num}`);
    }
    return import_supra_l1_sdk_core.BCS.bcsSerializeU16(num);
  }, []);
  const serializeUint32 = (0, import_react4.useCallback)((value) => {
    let num;
    if (typeof value === "string") {
      num = parseInt(value, 10);
    } else if (typeof value === "bigint") {
      num = Number(value);
    } else {
      num = value;
    }
    if (num < 0 || num > 4294967295) {
      throw new Error(`u32 value out of range: ${num}`);
    }
    return import_supra_l1_sdk_core.BCS.bcsSerializeU32(num);
  }, []);
  const serializeUint64 = (0, import_react4.useCallback)((value) => {
    let num;
    if (typeof value === "string") {
      num = BigInt(value);
    } else if (typeof value === "number") {
      num = BigInt(value);
    } else {
      num = value;
    }
    if (num < 0) {
      throw new Error(`u64 value cannot be negative: ${num}`);
    }
    return import_supra_l1_sdk_core.BCS.bcsSerializeUint64(num);
  }, []);
  const serializeUint128 = (0, import_react4.useCallback)((value) => {
    let num;
    if (typeof value === "string") {
      num = BigInt(value);
    } else if (typeof value === "number") {
      num = BigInt(value);
    } else {
      num = value;
    }
    if (num < 0) {
      throw new Error(`u128 value cannot be negative: ${num}`);
    }
    return import_supra_l1_sdk_core.BCS.bcsSerializeU128(num);
  }, []);
  const serializeU256 = (0, import_react4.useCallback)((value) => {
    return import_supra_l1_sdk_core.BCS.bcsSerializeU256(value);
  }, []);
  const serializeBool = (0, import_react4.useCallback)((value) => {
    return import_supra_l1_sdk_core.BCS.bcsSerializeBool(value);
  }, []);
  const serializeVector = (0, import_react4.useCallback)((values, type) => {
    const serializer = new import_supra_l1_sdk_core.BCS.Serializer();
    serializer.serializeU32AsUleb128(values.length);
    values.forEach((value) => {
      if (type === "u64") {
        serializer.serializeU64(value);
      } else if (type === "bool") {
        serializer.serializeBool(value);
      } else if (type === "string") {
        serializer.serializeStr(value);
      } else if (type === "address") {
        const accountAddress = import_supra_l1_sdk_core.TxnBuilderTypes.AccountAddress.fromHex(value);
        serializer.serializeFixedBytes(accountAddress.address);
      } else {
        serializer.serializeStr(value);
      }
    });
    return serializer.getBytes();
  }, []);
  const hexToString = (hex, type) => {
    if (!hex) {
      return "";
    }
    if (type !== "String") {
      try {
        return BigInt(hex).toString();
      } catch (error) {
        console.error("Error converting hex to string:", error);
        return hex;
      }
    }
    try {
      const cleanHex = hex.slice(2);
      return Buffer.from(cleanHex, "hex").toString().slice(1);
    } catch (error) {
      console.error("Error converting hex to string:", error);
      return hex;
    }
  };
  const stringToHex = (str) => {
    const encoder = new TextEncoder();
    const bytes = encoder.encode(str);
    let hexString = "";
    for (let i = 0; i < bytes.length; i++) {
      const hex = bytes[i].toString(16).padStart(2, "0");
      hexString += hex;
    }
    return hexString;
  };
  const serializeValueByType = (0, import_react4.useCallback)(
    (value, type, serializer) => {
      var _a;
      const ser = serializer || new import_supra_l1_sdk_core.BCS.Serializer();
      const shouldReturnBytes = !serializer;
      if (type.startsWith("0x1::option::Option<")) {
        if (value === null || value === void 0) {
          ser.serializeU8(0);
        } else {
          ser.serializeU8(1);
          const innerType = type.slice(21, -1);
          serializeValueByType(value, innerType, ser);
        }
        return shouldReturnBytes ? ser.getBytes() : new Uint8Array(0);
      }
      if (type.startsWith("vector<")) {
        const vectorMatch = type.match(/vector<(.+)>$/);
        if (!vectorMatch) {
          throw new Error(`Invalid vector type format: ${type}`);
        }
        const innerType = vectorMatch[1];
        if (innerType === "u8") {
          let bytes;
          if (typeof value === "string") {
            const cleanHex = value.startsWith("0x") ? value.slice(2) : value;
            bytes = new Uint8Array(
              ((_a = cleanHex.match(/.{1,2}/g)) == null ? void 0 : _a.map((byte) => parseInt(byte, 16))) || []
            );
          } else if (value instanceof Uint8Array) {
            bytes = value;
          } else if (Array.isArray(value)) {
            bytes = new Uint8Array(
              value.map((item) => {
                const u8 = typeof item === "string" ? parseInt(item, 10) : item;
                if (u8 < 0 || u8 > 255) {
                  throw new Error(`u8 value out of range in vector: ${u8}`);
                }
                return u8;
              })
            );
          } else {
            throw new Error(
              `Expected string, Uint8Array, or number[] for vector<u8>, got ${typeof value}`
            );
          }
          ser.serializeU32AsUleb128(bytes.length);
          for (let i = 0; i < bytes.length; i++) {
            ser.serializeU8(bytes[i]);
          }
        } else {
          if (!Array.isArray(value)) {
            throw new Error(
              `Expected array for vector<${innerType}>, got ${typeof value}`
            );
          }
          ser.serializeU32AsUleb128(value.length);
          for (const item of value) {
            serializeValueByType(item, innerType, ser);
          }
        }
        return shouldReturnBytes ? ser.getBytes() : new Uint8Array(0);
      }
      if (type.startsWith("0x1::object::Object")) {
        if (typeof value !== "string") {
          throw new Error(`Expected string for Object, got ${typeof value}`);
        }
        const objectAddress = import_supra_l1_sdk_core.TxnBuilderTypes.AccountAddress.fromHex(value);
        ser.serializeFixedBytes(objectAddress.address);
        return shouldReturnBytes ? ser.getBytes() : new Uint8Array(0);
      }
      switch (type) {
        case "address":
          if (typeof value !== "string") {
            throw new Error(`Expected string for address, got ${typeof value}`);
          }
          const accountAddress = import_supra_l1_sdk_core.TxnBuilderTypes.AccountAddress.fromHex(value);
          ser.serializeFixedBytes(accountAddress.address);
          break;
        case "u8":
          const u8 = typeof value === "string" ? parseInt(value, 10) : value;
          if (u8 < 0 || u8 > 255) {
            throw new Error(`u8 value out of range: ${u8}`);
          }
          ser.serializeU8(u8);
          break;
        case "u16":
          const u16 = typeof value === "string" ? parseInt(value, 10) : typeof value === "bigint" ? Number(value) : value;
          if (u16 < 0 || u16 > 65535) {
            throw new Error(`u16 value out of range: ${u16}`);
          }
          ser.serializeU16(u16);
          break;
        case "u32":
          const u32 = typeof value === "string" ? parseInt(value, 10) : typeof value === "bigint" ? Number(value) : value;
          if (u32 < 0 || u32 > 4294967295) {
            throw new Error(`u32 value out of range: ${u32}`);
          }
          ser.serializeU32(u32);
          break;
        case "u64":
          const u64 = typeof value === "string" ? BigInt(value) : typeof value === "number" ? BigInt(value) : value;
          if (u64 < 0) {
            throw new Error(`u64 value cannot be negative: ${u64}`);
          }
          ser.serializeU64(u64);
          break;
        case "u128":
          const u128 = typeof value === "string" ? BigInt(value) : typeof value === "number" ? BigInt(value) : value;
          if (u128 < 0) {
            throw new Error(`u128 value cannot be negative: ${u128}`);
          }
          ser.serializeU128(u128);
          break;
        case "u256":
          if (typeof value !== "bigint") {
            throw new Error(`Expected bigint for u256, got ${typeof value}`);
          }
          ser.serializeU256(value);
          break;
        case "bool":
          if (typeof value !== "boolean") {
            throw new Error(`Expected boolean, got ${typeof value}`);
          }
          ser.serializeBool(value);
          break;
        case "0x1::string::String":
          if (typeof value !== "string") {
            throw new Error(`Expected string, got ${typeof value}`);
          }
          ser.serializeStr(value);
          break;
        default:
          throw new Error(`Unsupported type: ${type}`);
      }
      return shouldReturnBytes ? ser.getBytes() : new Uint8Array(0);
    },
    []
  );
  const serializeArgsFromTypes = (0, import_react4.useCallback)(
    (args, paramTypes) => {
      if (args.length !== paramTypes.length) {
        throw new Error(
          `Argument count mismatch: expected ${paramTypes.length}, got ${args.length}`
        );
      }
      return args.map((arg, index) => {
        try {
          const paramType = paramTypes[index].replace("&signer", "").trim();
          return serializeValueByType(arg, paramType);
        } catch (error) {
          const errorMessage = error instanceof Error ? error.message : String(error);
          throw new Error(
            `Failed to serialize argument ${index} (${paramTypes[index]}): ${errorMessage}`
          );
        }
      });
    },
    [serializeValueByType]
  );
  const fetchModuleABI = (0, import_react4.useCallback)(
    async (moduleAddress, moduleName, rpcUrl) => {
      const storedABI = getStoredABI(moduleAddress, moduleName);
      if (storedABI) {
        return storedABI;
      }
      const baseUrl = rpcUrl || (process.env.NEXT_PUBLIC_SUPRA_CHAIN_ID === "8" ? "https://rpc-mainnet.supra.com" : "https://rpc-testnet.supra.com");
      const url = `${baseUrl}/rpc/v3/accounts/${moduleAddress}/modules/${moduleName}`;
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Failed to fetch ABI: ${response.statusText}`);
        }
        const data = await response.json();
        return data.abi;
      } catch (error) {
        console.error("Error fetching module ABI:", error);
        throw new Error(
          `Failed to fetch module ABI: ${error instanceof Error ? error.message : String(error)}`
        );
      }
    },
    []
  );
  const getFunctionParamTypes = (0, import_react4.useCallback)(
    async (moduleAddress, moduleName, functionName, rpcUrl) => {
      const moduleABI = await fetchModuleABI(moduleAddress, moduleName, rpcUrl);
      if (!moduleABI.exposed_functions) {
        throw new Error("Invalid module ABI response");
      }
      const functionDef = moduleABI.exposed_functions.find(
        (func) => func.name === functionName
      );
      if (!functionDef) {
        throw new Error(`Function ${functionName} not found in module ${moduleName}`);
      }
      return functionDef.params.filter((param) => {
        const trimmed = param.trim();
        return trimmed !== "signer" && trimmed !== "&signer";
      });
    },
    [fetchModuleABI]
  );
  const serializeTransactionArgs = (0, import_react4.useCallback)(
    async (args, moduleAddress, moduleName, functionName, rpcUrl) => {
      const paramTypes = await getFunctionParamTypes(
        moduleAddress,
        moduleName,
        functionName,
        rpcUrl
      );
      return serializeArgsFromTypes(args, paramTypes);
    },
    [getFunctionParamTypes, serializeArgsFromTypes]
  );
  return {
    stringToUint8Array,
    addressToUint8Array,
    serializeString,
    serializeUint8,
    serializeUint16,
    serializeUint32,
    serializeUint64,
    serializeUint128,
    serializeU256,
    serializeBool,
    serializeVector,
    deserializeString,
    deserializeVector,
    hexToString,
    stringToHex,
    // ABI-based serialization
    serializeValueByType,
    serializeArgsFromTypes,
    fetchModuleABI,
    getFunctionParamTypes,
    serializeTransactionArgs
    // Main function to use
  };
};
var useConversionUtils_default = useConversionUtils;

// src/components/ui/button.tsx
var React3 = __toESM(require("react"));
var import_react_slot2 = require("@radix-ui/react-slot");
var import_class_variance_authority2 = require("class-variance-authority");
var import_jsx_runtime4 = require("react/jsx-runtime");
var buttonVariants2 = (0, import_class_variance_authority2.cva)(
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button2 = React3.forwardRef(
  (_a, ref) => {
    var _b = _a, { className, variant, size, asChild = false } = _b, props = __objRest(_b, ["className", "variant", "size", "asChild"]);
    const Comp = asChild ? import_react_slot2.Slot : "button";
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      Comp,
      __spreadValues({
        className: cn2(buttonVariants2({ variant, size, className })),
        ref
      }, props)
    );
  }
);
Button2.displayName = "Button";

// src/components/ui/dialog.tsx
var React4 = __toESM(require("react"));
var DialogPrimitive2 = __toESM(require("@radix-ui/react-dialog"));
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime5 = require("react/jsx-runtime");
var Dialog2 = DialogPrimitive2.Root;
var DialogTrigger = DialogPrimitive2.Trigger;
var DialogPortal2 = DialogPrimitive2.Portal;
var DialogClose = DialogPrimitive2.Close;
var DialogOverlay2 = React4.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DialogPortal2, { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    DialogPrimitive2.Overlay,
    __spreadValues({
      ref,
      className: cn2(
        "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
        className
      )
    }, props)
  ) });
});
DialogOverlay2.displayName = DialogPrimitive2.Overlay.displayName;
var DialogContent2 = React4.forwardRef((_a, ref) => {
  var _b = _a, { className, children } = _b, props = __objRest(_b, ["className", "children"]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(DialogPortal2, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(DialogOverlay2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      DialogPrimitive2.Content,
      __spreadProps(__spreadValues({
        ref,
        className: cn2(
          "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-lg",
          className
        )
      }, props), {
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(DialogPrimitive2.Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react3.X, { className: "h-4 w-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      })
    )
  ] });
});
DialogContent2.displayName = DialogPrimitive2.Content.displayName;
var DialogHeader2 = (_a) => {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    __spreadValues({
      className: cn2(
        "flex flex-col space-y-1.5 text-center sm:text-left",
        className
      )
    }, props)
  );
};
DialogHeader2.displayName = "DialogHeader";
var DialogFooter2 = (_a) => {
  var _b = _a, {
    className
  } = _b, props = __objRest(_b, [
    "className"
  ]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "div",
    __spreadValues({
      className: cn2(
        "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
        className
      )
    }, props)
  );
};
DialogFooter2.displayName = "DialogFooter";
var DialogTitle2 = React4.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    DialogPrimitive2.Title,
    __spreadValues({
      ref,
      className: cn2(
        "text-lg font-semibold leading-none tracking-tight",
        className
      )
    }, props)
  );
});
DialogTitle2.displayName = DialogPrimitive2.Title.displayName;
var DialogDescription2 = React4.forwardRef((_a, ref) => {
  var _b = _a, { className } = _b, props = __objRest(_b, ["className"]);
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    DialogPrimitive2.Description,
    __spreadValues({
      ref,
      className: cn2("text-sm text-muted-foreground", className)
    }, props)
  );
});
DialogDescription2.displayName = DialogPrimitive2.Description.displayName;

// src/components/ui/sonner.tsx
var import_sonner4 = require("sonner");
var import_jsx_runtime6 = require("react/jsx-runtime");
var Toaster = (_a) => {
  var _b = _a, { theme = "system" } = _b, props = __objRest(_b, ["theme"]);
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
    import_sonner4.Toaster,
    __spreadValues({
      theme,
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      }
    }, props)
  );
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Button,
  ConnectWalletHandler,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  Toaster,
  WALLET_EVENTS,
  buttonVariants,
  cn,
  getStoredABI,
  standardizeAddress,
  useConversionUtils,
  useSupraMultiWallet
});
//# sourceMappingURL=index.js.map