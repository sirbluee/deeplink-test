"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Copy, Check, Terminal, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { Textarea } from "@/components/ui/textarea";

interface LaunchSectionProps {
  uri: string;
  onUriChange: (newUri: string) => void;
}

export function LaunchSection({ uri, onUriChange }: LaunchSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleLaunch = () => {
    if (!uri || uri.trim() === "") {
      toast({
        variant: "destructive",
        title: "Empty URI",
        description: "Please provide a valid deep link URI.",
      });
      return;
    }
    window.location.href = uri;
    toast({
      title: "Redirecting...",
      description: "Attempting to open the Wing Bank application.",
    });
  };

  const handleCopy = () => {
    if (!uri || uri.trim() === "") return;
    navigator.clipboard.writeText(uri);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast({
      title: "Link Copied",
      description: "The deep link has been copied to your clipboard.",
    });
  };

  const handleClear = () => {
    onUriChange("");
    toast({
      title: "Cleared",
      description: "The input field has been cleared.",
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
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={uri.trim() === ""}
                title="Clear input"
                className="h-8 px-2 text-muted-foreground hover:text-destructive transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleCopy}
                disabled={uri.trim() === ""}
                title="Copy to clipboard"
                className="h-8 px-2 text-muted-foreground hover:text-primary transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </Button>
            </div>
          </div>
          <Textarea
            value={uri}
            onChange={(e) => onUriChange(e.target.value)}
            className="font-mono text-xs break-all bg-muted p-3 rounded-md text-muted-foreground resize-none min-h-[120px] border-none focus-visible:ring-1 focus-visible:ring-primary/20"
            placeholder="Paste your wingbankstage:// deep link here..."
          />
        </div>
      </div>

      <Button
        size="lg"
        onClick={handleLaunch}
        disabled={uri.trim() === ""}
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
