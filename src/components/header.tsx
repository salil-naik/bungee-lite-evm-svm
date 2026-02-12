"use client";

import { AppKitButton } from "@reown/appkit/react";

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-gray-200 px-4 py-3 dark:border-gray-800">
      <h1 className="text-lg font-semibold">Bungee Lite</h1>
      <AppKitButton />
    </header>
  );
}
