"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useScroll, useSpring, useTransform } from "framer-motion";

const EXEC_EASE = [0.16, 1, 0.3, 1] as const;

export function ExecutiveMotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  // Ensure every separate page navigation opens cleanly at the top of the new page
  useEffect(() => {
    if (typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }
  }, [pathname]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ExecutiveScrollRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 right-0 left-0 z-[120] h-[3px] bg-gradient-to-r from-[#0F172A] via-[#8A6D3B] to-[#B89860] pointer-events-none"
    />
  );
}

export function HeroStagger({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: EXEC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RuleReveal({
  className = "",
  delay = 0.05,
}: {
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.35 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay, ease: EXEC_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-[2.5px] rounded-full bg-gradient-to-r from-[#0F172A] to-[#B89860] ${className}`}
    />
  );
}

export function EditorialReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay, ease: EXEC_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxPortraitFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}
