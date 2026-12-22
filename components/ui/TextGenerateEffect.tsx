"use client";
import { Fragment, useEffect } from "react";
import { motion, stagger, useAnimate } from "framer-motion";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  id,
}: {
  words: string;
  className?: string;
  id?: string;
}) => {
  const [scope, animate] = useAnimate();
  const wordsArray = words.split(" ");

  useEffect(() => {
    animate(
      "span",
      {
        opacity: 1,
      },
      {
        duration: 2,
        delay: stagger(0.2),
      }
    );
  }, [animate, words]);

  return (
    <h1 id={id} className={cn("font-bold", className)}>
      <motion.span
        ref={scope}
        className="my-4 block leading-snug tracking-wide dark:text-white text-black"
      >
        {wordsArray.map((word, idx) => {
          return (
            <Fragment key={word + idx}>
              <motion.span
                className={`${
                  idx > 3 ? "text-purple" : "dark:text-white text-black"
                } inline-block opacity-0`}
              >
                {word}
              </motion.span>
              {idx < wordsArray.length - 1 ? " " : null}
            </Fragment>
          );
        })}
      </motion.span>
    </h1>
  );
};
