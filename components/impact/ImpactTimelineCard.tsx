"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Heading } from "../ui/Heading";
import { Text } from "../ui/Text";
import { formatDate } from "../../lib/utils";
import { Skeleton } from "../ui/Skeleton";

export interface ImpactTimelineCardProps {
  date?: string;
  title?: string;
  body?: string;
  imageUrl?: string;
  isLast?: boolean;
  loading?: boolean;
}

export function ImpactTimelineCard({
  date,
  title,
  body,
  imageUrl,
  isLast = false,
  loading = false,
}: ImpactTimelineCardProps) {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  if (loading) {
    return (
      <div className="flex gap-5">
        {/* Timeline spine */}
        <div className="flex flex-col items-center">
          <Skeleton className="w-10 h-10 rounded-full" />
          {!isLast && <div className="w-[2px] flex-1 bg-zinc-100 mt-2" />}
        </div>
        {/* Card */}
        <div className="flex-1 pb-8 space-y-2">
          <Skeleton className="h-3 w-24 mt-2.5" />
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex gap-5">
      {/* Timeline spine + dot */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-10 h-10 rounded-full bg-ongoing/10 border-2 border-ongoing/30 flex items-center justify-center">
          <div className="w-3 h-3 rounded-full bg-ongoing" />
        </div>
        {!isLast && <div className="w-[2px] flex-1 bg-zinc-200/80 mt-2 mb-0" />}
      </div>

      {/* Content Card */}
      <motion.div
        className="flex-1 pb-10"
        variants={cardVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {date && (
          <Text variant="caption" muted className="mb-2 font-semibold uppercase tracking-wider block">
            📅 {formatDate(date)}
          </Text>
        )}

        {/* Impact Timeline heading uses font-serif per spec section 6 */}
        <Heading level={3} font="serif" className="mb-3 text-[20px] leading-snug font-normal">
          {title}
        </Heading>

        <Text muted className="leading-relaxed text-[15px]">
          {body}
        </Text>

        {imageUrl && (
          <div className="relative mt-4 h-52 w-full rounded-card overflow-hidden bg-zinc-100">
            <Image
              src={imageUrl}
              alt={title ?? "Impact update photo"}
              fill
              className="object-cover"
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
