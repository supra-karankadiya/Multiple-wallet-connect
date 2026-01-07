"use client";

import Image from "next/image";
import ConnectWalletHandler from "@/components/ConnectWalletHandler";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-black text-white">


      <div className="mt-32">
        <ConnectWalletHandler>
          {({ isConnected, handleConnect, handleDisconnect, accounts, balance }) => (
            <div className="flex flex-col items-center gap-4">
              {isConnected ? (
                <div className="flex flex-col gap-4 text-center">
                  <div className="p-4 border rounded-lg bg-zinc-900 border-zinc-800">
                    <p className="text-zinc-400 mb-1">Status</p>
                    <p className="text-green-500 font-bold">Connected</p>
                  </div>

                  <div className="p-4 border rounded-lg bg-zinc-900 border-zinc-800">
                    <p className="text-zinc-400 mb-1">Account</p>
                    <p className="font-mono text-sm truncate max-w-[300px]">{accounts[0]}</p>
                  </div>

                  <div className="p-4 border rounded-lg bg-zinc-900 border-zinc-800">
                    <p className="text-zinc-400 mb-1">Balance</p>
                    <p className="font-mono text-xl font-bold">{balance}</p>
                  </div>

                  <Button
                    onClick={handleDisconnect}
                    variant="destructive"
                    className="mt-4"
                  >
                    Disconnect Wallet
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={handleConnect}
                  size="lg"
                  className="bg-white text-black hover:bg-zinc-200 font-bold px-8 py-6 rounded-full text-lg"
                >
                  Connect Wallet
                </Button>
              )}
            </div>
          )}
        </ConnectWalletHandler>
      </div>
    </div>
  );
}
