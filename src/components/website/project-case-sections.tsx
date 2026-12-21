"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "framer-motion";
import {
  Target,
  Layers3,
  ChartNoAxesColumnIncreasing,
  ChevronDown,
} from "lucide-react";

export function ProjectCaseSections({
  problem,
  solution,
  result,
}: {
  problem: string;
  solution: string;
  result: string;
}) {
  const [expanded, setExpanded] = useState<number[]>([0, 1, 2]);
  const reducedMotion = useReducedMotion();

  const sections = [
    { title: "The problem", text: problem, icon: Target },
    { title: "The solution", text: solution, icon: Layers3 },
    {
      title: "The outcome",
      text: result,
      icon: ChartNoAxesColumnIncreasing,
    },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="wil-case-sections">
        {sections.map((section, index) => {
          const open = expanded.includes(index);

          return (
            <article className="wil-case-card" key={section.title}>
              <h2 className="wil-case-desktop-heading">
                <section.icon size={25} aria-hidden="true" />
                {section.title}
              </h2>

              <p className="wil-case-desktop-content">
                {section.text}
              </p>

              <h2 className="wil-case-mobile-heading">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={"case-panel-" + index}
                  onClick={() =>
                    setExpanded(current =>
                      current.includes(index)
                        ? current.filter(value => value !== index)
                        : [...current, index]
                    )
                  }
                >
                  <section.icon size={22} aria-hidden="true" />
                  {section.title}

                  <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.2 }}
                    className="wil-case-chevron"
                  >
                    <ChevronDown size={18} aria-hidden="true" />
                  </motion.span>
                </button>
              </h2>

              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    id={"case-panel-" + index}
                    className="wil-case-mobile-content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.22,
                    }}
                  >
                    <p>{section.text}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </article>
          );
        })}
      </div>
    </MotionConfig>
  );
}
