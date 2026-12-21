"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import { Check, ChevronDown } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";

type Category = {
  label: string;
  value: string;
};

type Props = {
  items: Category[];
  value: string;
  onChange: (value: string) => void;
  label: string;
};

export function WilCategoryNavigation({
  items,
  value,
  onChange,
  label,
}: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);

  const overflow = items.slice(3);
  const overflowActive = overflow.some(item => item.value === value);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function resize() {
      if (window.innerWidth >= 768) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", outside);
    window.addEventListener("resize", resize);

    return () => {
      document.removeEventListener("pointerdown", outside);
      window.removeEventListener("resize", resize);
    };
  }, []);

  function choose(next: string) {
    onChange(next);
    setOpen(false);
  }

  function openDropdown(focusLast = false) {
    setOpen(true);

    requestAnimationFrame(() => {
      const selected = overflow.findIndex(item => item.value === value);
      const index = focusLast
        ? overflow.length - 1
        : Math.max(0, selected);

      optionRefs.current[index]?.focus({ preventScroll: true });
    });
  }

  function closeDropdown(restoreFocus = false) {
    setOpen(false);

    if (restoreFocus) {
      trigger.current?.focus({ preventScroll: true });
    }
  }

  function keyboard(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      event.stopPropagation();
      closeDropdown(true);
    }
  }

  function optionKeyboard(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    let next = index;

    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % overflow.length;
        break;

      case "ArrowUp":
        next = (index - 1 + overflow.length) % overflow.length;
        break;

      case "Home":
        next = 0;
        break;

      case "End":
        next = overflow.length - 1;
        break;

      default:
        return;
    }

    event.preventDefault();
    optionRefs.current[next]?.focus({ preventScroll: true });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={root}
        className="wil-category-navigation"
        role="group"
        aria-label={label}
        onKeyDown={keyboard}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setOpen(false);
          }
        }}
      >
        <div className="wil-category-row">
          {items.map((item, index) => (
            <button
              key={item.value}
              type="button"
              className={`wil-category-tab ${
                index >= 3 ? "wil-category-desktop-only" : ""
              }`}
              aria-pressed={item.value === value}
              onClick={() => choose(item.value)}
            >
              <span>{item.label}</span>

              {item.value === value && (
                <motion.span
                  layoutId={`${id}-active-indicator`}
                  className="wil-category-indicator"
                  transition={{
                    type: "spring",
                    stiffness: 440,
                    damping: 37,
                  }}
                  aria-hidden="true"
                />
              )}
            </button>
          ))}

          {overflow.length > 0 && (
            <div
              className="wil-category-more"
              data-open={open}
              data-active={overflowActive}
            >
              <button
                ref={trigger}
                type="button"
                className="wil-category-tab wil-category-more-trigger"
                aria-label="More categories"
                aria-expanded={open}
                aria-controls={`${id}-overflow`}
                onClick={() => {
                  if (open) closeDropdown();
                  else openDropdown();
                }}
                onKeyDown={event => {
                  if (
                    event.key === "ArrowDown" ||
                    event.key === "ArrowUp"
                  ) {
                    event.preventDefault();
                    openDropdown(event.key === "ArrowUp");
                  }
                }}
              >
                <span>More</span>

                <ChevronDown
                  size={14}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />

                {overflowActive && (
                  <span
                    className="wil-category-indicator"
                    aria-hidden="true"
                  />
                )}
              </button>

              <div className="wil-category-dropdown-position">
                <div
                  id={`${id}-overflow`}
                  className="wil-category-dropdown"
                  role="group"
                  aria-label="Additional categories"
                  aria-hidden={!open}
                  inert={!open}
                >
                  {overflow.map((item, index) => (
                    <button
                      ref={element => {
                        optionRefs.current[index] = element;
                      }}
                      key={item.value}
                      type="button"
                      className="wil-category-option"
                      aria-pressed={item.value === value}
                      onKeyDown={event => optionKeyboard(event, index)}
                      onClick={() => {
                        choose(item.value);
                        trigger.current?.focus({ preventScroll: true });
                      }}
                    >
                      <span>{item.label}</span>

                      {item.value === value && (
                        <Check
                          size={16}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        <span className="sr-only" aria-live="polite">
          Selected category: {items.find(item => item.value === value)?.label}
        </span>
      </div>
    </MotionConfig>
  );
}
