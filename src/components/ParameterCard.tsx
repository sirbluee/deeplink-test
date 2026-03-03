"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DeeplinkParams } from "@/lib/deeplink-utils";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Info } from "lucide-react";

interface ParameterCardProps {
  params: DeeplinkParams;
}

export function ParameterCard({ params }: ParameterCardProps) {
  const paramEntries = Object.entries(params);

  if (paramEntries.length === 0) return null;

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
