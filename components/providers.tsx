"use client";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { SidebarProvider } from "#/packages/ui/src/components/sidebar";
import { Toaster } from "#/packages/ui/src/components/sonner";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import * as React from "react";
import { Suspense } from "react";

import { getQueryClient } from "#/app/get-query-client";

export function Providers({ children }: { children: React.ReactNode }) {
  const queryClient = getQueryClient();

  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      forcedTheme="dark"
      enableSystem={false}
      themes={["dark"]}
      disableTransitionOnChange
      enableColorScheme
    >
      <QueryClientProvider client={queryClient}>
        <SidebarProvider open={false}>
          <main className="w-full shrink-0">
            <Suspense fallback={"loading"}>{children}</Suspense>
          </main>
        </SidebarProvider>
        <Toaster />
        <ReactQueryDevtools />
      </QueryClientProvider>
    </NextThemesProvider>
  );
}
