"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

/** Wraps the app in Framer Motion's reduced-motion configuration for OS accessibility preferences. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
