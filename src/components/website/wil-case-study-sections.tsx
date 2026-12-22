"use client";

import { useId, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Layers,
  Target,
  ChartNoAxesColumnIncreasing,
} from "lucide-react";

type Props = {
  challenge: string;
  solution: string;
  outcome: string;
};

export function WilCaseStudySections({
  challenge,
  solution,
  outcome,
}: Props) {
  const id = useId();

  const [expanded, setExpanded] = useState<number[]>([0]);

  const items = [
    {
      title: "The challenge",
      description: challenge,
      icon: Target,
    },
    {
      title: "The solution",
      description: solution,
      icon: Layers,
    },
    {
      title: "Intended outcomes",
      description: outcome,
      icon: ChartNoAxesColumnIncreasing,
    },
  ];

  function toggle(index: number) {
    setExpanded(previous =>
      previous.includes(index)
        ? previous.filter(value => value !== index)
        : [...previous, index]
    );
  }

  return (
    <div className="wil-cs-sections">
      {items.map((item, index) => {
        const open = expanded.includes(index);
        const panelId = `${id}-panel-${index}`;

        return (
          <article
            key={item.title}
            className="wil-cs-analysis-card"
            data-open={open}
          >
            <h2 className="wil-cs-analysis-heading">
              <span className="wil-cs-desktop-analysis-title">
                <item.icon aria-hidden="true" />
                {item.title}
              </span>

              <button
                type="button"
                className="wil-cs-accordion-trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggle(index)}
              >
                <item.icon aria-hidden="true" />

                <span>{item.title}</span>

                <ChevronDown
                  className="wil-cs-chevron"
                  aria-hidden="true"
                />
              </button>
            </h2>

            <div
              id={panelId}
              className="wil-cs-analysis-panel"
            >
              <div className="wil-cs-analysis-inner">
                <p>{item.description}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function WilPreviewLink({ src }: { src: string }) {
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className="wil-sp-button wil-sp-primary"
    >
      View design preview
      <ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}
