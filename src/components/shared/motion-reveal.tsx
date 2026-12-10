"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  fadeInUpVariants,
  fadeInVariants,
  scaleInVariants,
  viewportConfig,
} from "@/config/animation.config";
import { cn } from "@/lib/utils";

type MotionPreset = "fade" | "fadeUp" | "scale";

const presetMap = {
  fade: fadeInVariants,
  fadeUp: fadeInUpVariants,
  scale: scaleInVariants,
};

interface MotionRevealProps {
  children: React.ReactNode;
  preset?: MotionPreset;
  delay?: number;
  className?: string;
}

export function MotionReveal({
  children,
  preset = "fadeUp",
  delay = 0,
  className,
}: MotionRevealProps) {
  return (
    <motion.div
      variants={presetMap[preset]}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      transition={{ delay }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
