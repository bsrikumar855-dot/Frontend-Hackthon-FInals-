"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Card } from "../ui/Card";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { Badge } from "../ui/Badge";
import { Skeleton } from "../ui/Skeleton";

export interface StoryCardProps {
  title?: string;
  body?: string;
  imageUrl?: string;
  tag?: string;
  loading?: boolean;
}

export function StoryCard({
  title,
  body,
  imageUrl,
  tag,
  loading = false,
}: StoryCardProps) {
  const shouldReduceMotion = useReducedMotion();

  if (loading) {
    return (
      <Card className="overflow-hidden">
        <Skeleton className="h-56 w-full rounded-none" />
        <div className="p-5 space-y-2">
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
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
      <Card hoverable className="overflow-hidden group">
        {imageUrl && (
          <div className="relative h-56 w-full bg-zinc-100 overflow-hidden">
            <Image
              src={imageUrl}
              alt={title ?? "Story image"}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            />
          </div>
        )}
        <div className="p-5">
          {tag && (
            <Badge variant="secondary" className="mb-3 text-[10px] font-extrabold uppercase tracking-widest">
              {tag}
            </Badge>
          )}
          <Heading level={3} font="serif" className="mb-2 text-[19px] font-normal leading-snug group-hover:text-ongoing transition-colors duration-150">
            {title}
          </Heading>
          <Text muted className="text-sm leading-relaxed line-clamp-3">
            {body}
          </Text>
        </div>
      </Card>
    </motion.div>
  );
}
