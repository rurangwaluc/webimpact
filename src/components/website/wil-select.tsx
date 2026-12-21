"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Check, ChevronDown } from "lucide-react";

export type WilOption = {
  value: string;
  label: string;
};

export function WilSelect({
  label,
  value,
  options,
  onChange,
  placeholder = "Choose an option",
  name,
  required = false,
}: {
  label: string;
  value: string;
  options: WilOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  name?: string;
  required?: boolean;
}) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  const selected = options.find(item => item.value === value);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", outside);

    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  useEffect(() => {
    if (open) {
      document.getElementById(`${id}-${active}`)
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [open, active, id]);

  function select(index: number) {
    if (!options[index]) return;

    onChange(options[index].value);
    setOpen(false);
    trigger.current?.focus();
  }

  function keyboard(event: KeyboardEvent<HTMLButtonElement>) {
    const keys = [
      "ArrowDown", "ArrowUp", "Home", "End",
      "Enter", " ", "Escape", "Tab"
    ];

    if (!keys.includes(event.key)) {
      if (event.key.length === 1) {
        const index = options.findIndex(option =>
          option.label.toLowerCase().startsWith(event.key.toLowerCase())
        );

        if (index >= 0) {
          event.preventDefault();
          setActive(index);
          setOpen(true);
        }
      }

      return;
    }

    if (event.key === "Tab") {
      setOpen(false);
      return;
    }

    event.preventDefault();

    if (event.key === "Escape") {
      setOpen(false);
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      if (open) select(active);
      else setOpen(true);
      return;
    }

    setOpen(true);

    if (event.key === "Home") {
      setActive(0);
    } else if (event.key === "End") {
      setActive(Math.max(0, options.length - 1));
    } else {
      setActive(index => Math.max(
        0,
        Math.min(
          options.length - 1,
          index + (event.key === "ArrowDown" ? 1 : -1)
        )
      ));
    }
  }

  return (
    <div
      ref={root}
      className="wil-select"
      data-open={open}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <label id={`${id}-label`} htmlFor={`${id}-trigger`}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>

      {name && <input type="hidden" name={name} value={value} />}

      <button
        ref={trigger}
        id={`${id}-trigger`}
        type="button"
        role="combobox"
        aria-labelledby={`${id}-label`}
        aria-expanded={open}
        aria-required={required}
        aria-haspopup="listbox"
        aria-controls={`${id}-options`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        className="wil-select-trigger"
        onKeyDown={keyboard}
        onClick={() => {
          setActive(Math.max(
            0,
            options.findIndex(item => item.value === value)
          ));
          setOpen(previous => !previous);
        }}
      >
        <span>{selected?.label || placeholder}</span>
        <ChevronDown size={17} aria-hidden="true" />
      </button>

      <div className="wil-select-positioner">
        <div
          id={`${id}-options`}
          role="listbox"
          aria-labelledby={`${id}-label`}
          aria-hidden={!open}
          inert={!open}
          className="wil-select-options"
        >
          {options.map((option, index) => (
            <div
              id={`${id}-${index}`}
              role="option"
              aria-selected={option.value === value}
              key={option.value}
              data-active={index === active}
              className="wil-select-option"
              onPointerMove={() => setActive(index)}
              onPointerDown={event => event.preventDefault()}
              onClick={() => select(index)}
            >
              <span>{option.label}</span>
              {option.value === value && (
                <Check size={16} aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
