"use client";
import React, { useState, type ReactNode } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";

type NavItem = {
  name: string;
  link: string;
  icon?: ReactNode;
  cta?: boolean;
};

export const FloatingNav = ({
  navItems,
  className,
}: {
  navItems: NavItem[];
  className?: string;
}) => {
  const { scrollYProgress } = useScroll();

  // Keep the navbar visible at the top of the page
  const [visible, setVisible] = useState(true);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else if (direction < 0) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex w-fit max-w-[calc(100vw-1.5rem)] fixed z-[5000] top-4 sm:top-6 md:top-8 inset-x-0 mx-auto items-center justify-center gap-0.5 sm:gap-2 md:gap-4 rounded-full sm:rounded-xl px-3 py-2.5 sm:px-6 sm:py-3.5 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]",
          className
        )}
        style={{
          backdropFilter: "blur(16px) saturate(180%)",
          backgroundColor: "rgba(17, 25, 40, 0.75)",
          border: "1px solid rgba(255, 255, 255, 0.125)",
        }}
        aria-label="Primary navigation"
      >
        {navItems.map((navItem) => (
          <a
            key={navItem.link}
            href={navItem.link}
            className={cn(
              "relative flex items-center gap-1 text-[11px] sm:text-sm whitespace-nowrap transition-colors",
              navItem.cta
                ? "ml-1 rounded-full bg-purple px-3 py-1.5 sm:px-4 font-semibold text-black hover:bg-white"
                : "px-1.5 py-1.5 text-white-100 hover:text-white"
            )}
          >
            {navItem.icon && <span className="block sm:hidden">{navItem.icon}</span>}
            <span>{navItem.name}</span>
          </a>
        ))}
      </motion.nav>
    </AnimatePresence>
  );
};
