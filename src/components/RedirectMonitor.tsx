"use client";

import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface RedirectMonitorProps {
  redirectUrl?: string;
}

export function RedirectMonitor({ redirectUrl }: RedirectMonitorProps) {
  const [returning, setReturning] = useState(false);

  useEffect(() => {
    // Detect if the user comes back to the tab after a delay
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        // User returned to the app
        setReturning(true);
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  return (
    <div className="mt-8 space-y-4">
      {returning && (
        <Alert className="bg-green-50 border-green-200 dark:bg-green-950/30 dark:border-green-900 animate-in fade-in slide-in-from-top-4 duration-500">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800 dark:text-green-400">Transaction Monitoring Active</AlertTitle>
          <AlertDescription className="text-green-700 dark:text-green-500">
            Detected return to application. 
            {redirectUrl ? (
              <> The transaction should have redirected to <span className="font-semibold underline break-all">{redirectUrl}</span> upon completion.</>
            ) : (
              <> No redirect URL was specified in the link parameters.</>
            )}
          </AlertDescription>
        </Alert>
      )}

      <div className="bg-secondary/30 rounded-xl p-6 border border-border">
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2 text-primary">
          <AlertCircle className="w-4 h-4" />
          Callback Configuration
        </h3>
        {redirectUrl ? (
          <p className="text-xs text-muted-foreground leading-relaxed">
            The transaction flow specifies a redirect to <code className="bg-white/50 px-1 rounded">{redirectUrl}</code>. 
            After authorization in the Wing Bank app, you will be navigated automatically to this address. 
            Monitoring ensures your session state is preserved during the transition.
          </p>
        ) : (
          <p className="text-xs text-muted-foreground leading-relaxed italic">
            No <code className="bg-white/50 px-1 rounded">redirect_url</code> parameter was detected. The application may not automatically return the user after payment.
          </p>
        )}
      </div>
    </div>
  );
}
