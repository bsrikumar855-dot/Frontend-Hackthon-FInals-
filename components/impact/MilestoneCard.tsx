"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Skeleton } from "../ui/Skeleton";

export interface MilestoneCardProps {
  milestone?: string;
  achievedOn?: string;
  description?: string;
  achieved?: boolean;
  loading?: boolean;
}

export function MilestoneCard({
  milestone,
  achievedOn,
  description,
  achieved = false,
  loading = false,
}: MilestoneCardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (loading) {
    return (
      <Card className="p-5 flex gap-4 items-start">
        <Skeleton className="w-10 h-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
        </div>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, margin: "-40px" }}
    >
      <Card className={`p-5 flex gap-4 items-start border ${achieved ? "border-trust/25 bg-trust/[0.02]" : "border-zinc-200/80"}`}>
        {/* Status icon */}
        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-lg select-none ${achieved ? "bg-trust/10 border-2 border-trust/25" : "bg-zinc-100 border-2 border-zinc-200"}`}>
          {achieved ? "✅" : "⏳"}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge variant={achieved ? "trust" : "secondary"} className="text-[9px]">
              {achieved ? "Achieved" : "Pending"}
            </Badge>
            {achievedOn && (
              <Text variant="caption" muted className="text-[11px]">
                {achievedOn}
              </Text>
            )}
          </div>
          <Heading level={4} className="mb-1 text-sm font-bold leading-snug">
            {milestone}
          </Heading>
          {description && (
            <Text muted className="text-xs leading-relaxed">
              {description}
            </Text>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
