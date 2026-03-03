"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Copy, Check, Terminal } from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface LaunchSectionProps {
  uri: string;
}

export function LaunchSection({ uri }: LaunchSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleLaunch = () => {
    window.location.href = uri;
    toast({
      title: "Redirecting...",
      description: "Attempting to open the Wing Bank application.",
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(uri);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Link Copied",
      description: "The deep link has been copied to your clipboard.",
    });
  };

  return (
    <div className="space-y-6 w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative bg-white dark:bg-card border border-border p-4 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-primary font-medium text-sm">
              <Terminal className="w-4 h-4" />
              <span>Deep Link URI</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-8 px-2 text-muted-foreground hover:text-primary transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
          </div>
          <div className="font-mono text-xs break-all bg-muted p-3 rounded-md text-muted-foreground select-all">
            {uri}
          </div>
        </div>
      </div>

      <Button
        size="lg"
        onClick={handleLaunch}
        className="w-full h-14 text-lg font-bold bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg shadow-accent/20 transition-all hover:scale-[1.01] active:scale-[0.98] group"
      >
        Launch Payment App
        <ExternalLink className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
      </Button>

      <p className="text-center text-xs text-muted-foreground">
        Ensure the Wing Bank application is installed on this device.
      </p>
    </div>
  );
}
