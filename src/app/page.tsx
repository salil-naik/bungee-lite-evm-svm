"use client";

import { useMemo } from "react";
import { Bungee, type BungeeConfig } from "@socket.tech/bungee";
import { useAppKit } from "@reown/appkit/react";
import { Header } from "@/components/header";
import "@socket.tech/bungee/styles.css";
import "@socket.tech/bungee/fonts.css";

export default function Home() {
  const { open } = useAppKit();

  const bungeeConfig: BungeeConfig = useMemo(
    () => ({
      apiKey: process.env.NEXT_PUBLIC_BUNGEE_API_KEY ?? "",
      eventHandlers: {
        onOpenWalletConnect: (network: "solana" | "eip155" | "tron") => {
          if (network === "solana") {
            open({ view: "Connect", namespace: "solana" });
          } else if (network === "eip155") {
            open({ view: "Connect", namespace: "eip155" });
          } else {
            open({ view: "Connect" });
          }
        },
      },
    }),
    [open]
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex flex-1 items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <Bungee config={bungeeConfig} />
        </div>
      </main>
    </div>
  );
}
