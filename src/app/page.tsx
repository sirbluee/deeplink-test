"use client";

import { useState, useMemo } from "react";
import { parseDeeplink } from "@/lib/deeplink-utils";
import { ParameterCard } from "@/components/ParameterCard";
import { LaunchSection } from "@/components/LaunchSection";
import { RedirectMonitor } from "@/components/RedirectMonitor";
import { Toaster } from "@/components/ui/toaster";
import { Navigation } from "lucide-react";

export default function Home() {
  const [uri, setUri] = useState("");
  
  // Re-parse the deeplink whenever the URI changes
  const { params } = useMemo(() => parseDeeplink(uri), [uri]);

  return (
    <main className="min-h-screen pb-20 pt-10 px-4 md:px-0">
      <div className="max-w-xl mx-auto space-y-8">
        {/* Header */}
        <header className="text-center space-y-3 animate-in fade-in slide-in-from-top-6 duration-700">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-primary-foreground shadow-xl mb-2 rotate-3 hover:rotate-0 transition-transform cursor-default">
            <Navigation className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-primary font-headline">
            WingLink Navigator
          </h1>
          <p className="text-muted-foreground max-w-sm mx-auto text-sm leading-relaxed">
            Securely activate transaction deep links and review payment parameters before launching the banking portal.
          </p>
        </header>

        {/* Content Sections */}
        <section className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
          <LaunchSection uri={uri} onUriChange={setUri} />
        </section>

        <section className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
          <ParameterCard params={params} isUriEmpty={uri.trim() === ""} />
        </section>

        {uri.trim() !== "" && (
          <section className="animate-in fade-in slide-in-from-bottom-6 duration-700 delay-400">
            <RedirectMonitor redirectUrl={params.redirect_url} />
          </section>
        )}

        {/* Footer */}
        <footer className="pt-10 text-center text-xs text-muted-foreground opacity-60">
          &copy; {new Date().getFullYear()} WingLink Navigator. Built for testing & integration.
        </footer>
      </div>
      <Toaster />
    </main>
  );
}
