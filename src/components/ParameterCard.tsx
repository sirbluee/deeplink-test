"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeeplinkParams } from "@/lib/deeplink-utils";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Info, Search } from "lucide-react";

interface ParameterCardProps {
  params: DeeplinkParams;
  isUriEmpty: boolean;
}

export function ParameterCard({ params, isUriEmpty }: ParameterCardProps) {
  const paramEntries = Object.entries(params);

  if (isUriEmpty) {
    return (
      <Card className="w-full shadow-md border-border border-dashed bg-muted/20">
        <CardContent className="flex flex-col items-center justify-center py-10 text-center space-y-3">
          <Search className="w-10 h-10 text-muted-foreground/30" />
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground">No Deep Link Provided</p>
            <p className="text-xs text-muted-foreground/60 max-w-[240px]">
              Input a valid Wing Bank deep link above to inspect its transaction parameters.
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (paramEntries.length === 0) {
    return (
      <Card className="w-full shadow-md border-border">
        <CardContent className="py-8 text-center">
          <p className="text-sm text-muted-foreground">No parameters found in the provided link.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full shadow-md border-border overflow-hidden">
      <CardHeader className="bg-primary/5 pb-4">
        <CardTitle className="text-lg font-semibold flex items-center gap-2 text-primary font-headline">
          <Info className="w-5 h-5" />
          Transaction Details
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="grid gap-4">
          {paramEntries.map(([key, value], index) => (
            <div key={key}>
              <div className="flex justify-between items-start group">
                <div className="flex flex-col">
                  <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1">
                    {key.replace(/_/g, ' ')}
                  </span>
                  <span className="text-sm font-semibold break-all">
                    {value}
                  </span>
                </div>
                {key === 'amount' && (
                  <Badge variant="secondary" className="bg-accent/20 text-accent-foreground border-none">
                    {params.currency || 'USD'}
                  </Badge>
                )}
              </div>
              {index < paramEntries.length - 1 && (
                <Separator className="mt-4 opacity-50" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
