"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme, type Theme } from "@/contexts/ThemeContext";

const themeOptions = [
  { value: "original", label: "Original" },
  { value: "glassy", label: "Glassy" },
  { value: "morphism", label: "Morphism" },
  { value: "neomorphism", label: "Neomorphism" },
] as const;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Don't render during SSR to avoid hydration issues
  if (!mounted) {
    return (
      <div className="theme-selector">
        <button className="theme-selector-button">
          Theme: Original
        </button>
      </div>
    );
  }

  const currentTheme = themeOptions.find(opt => opt.value === theme) || themeOptions[0];

  return (
    <div className="theme-selector" ref={dropdownRef}>
      <button
        className="theme-selector-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select theme"
        aria-expanded={isOpen}
      >
        <span className="theme-selector-label">Theme: {currentTheme.label}</span>
        <svg
          className={`theme-selector-chevron ${isOpen ? "open" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {isOpen && (
        <div className="theme-dropdown">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              className={`theme-option ${theme === option.value ? "active" : ""}`}
              onClick={() => {
                setTheme(option.value as Theme);
                setIsOpen(false);
              }}
              aria-label={`Switch to ${option.label} theme`}
            >
              {option.label}
              {theme === option.value && (
                <svg
                  className="theme-check-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
