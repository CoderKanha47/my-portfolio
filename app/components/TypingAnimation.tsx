"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface TypingAnimationProps {
  staticPrefix?: string;
  dynamicPart?: string;
  rotatingPhrases?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  accentColor?: string;
  className?: string;
  reducedMotion?: boolean;
}

export function TypingAnimation({
  staticPrefix = "Hi, I am ",
  dynamicPart = "Kiran",
  rotatingPhrases = [
    "Hi, I am Kiran.",
    "I build AI-powered products.",
    "I engineer full-stack applications.",
    "I turn ideas into reality.",
  ],
  typingSpeed = 60,
  deletingSpeed = 30,
  pauseDuration = 800,
  accentColor = "#4F46E5",
  className = "",
  reducedMotion = false,
}: TypingAnimationProps) {
  const initialText = reducedMotion ? rotatingPhrases[0] : "";
  const initialCursor = !reducedMotion;

  const [displayText, setDisplayText] = useState(initialText);
  const [showCursor, setShowCursor] = useState(initialCursor);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isInitialType, setIsInitialType] = useState(true);

  const typingTimeoutRef = useRef<number | undefined>(undefined);
  const cursorIntervalRef = useRef<number | undefined>(undefined);
  const isMountedRef = useRef(true);

  const cleanup = useCallback(() => {
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    if (cursorIntervalRef.current) {
      clearInterval(cursorIntervalRef.current);
    }
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    isMountedRef.current = true;

    cursorIntervalRef.current = window.setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);

    const type = () => {
      if (!isMountedRef.current) return;

      const currentPhrase = rotatingPhrases[phraseIndex];

      if (isInitialType) {
        const targetText = staticPrefix + dynamicPart;
        const nextText = targetText.slice(0, displayText.length + 1);
        setDisplayText(nextText);

        if (nextText === targetText) {
          setIsInitialType(false);
          setIsDeleting(false);
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, pauseDuration);
        } else {
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, typingSpeed);
        }
        return;
      }

      if (!isDeleting) {
        const nextText = currentPhrase.slice(0, displayText.length + 1);
        setDisplayText(nextText);

        if (nextText === currentPhrase) {
          setIsDeleting(true);
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, pauseDuration);
        } else {
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, typingSpeed);
        }
      } else {
        const nextText = currentPhrase.slice(0, displayText.length - 1);
        setDisplayText(nextText);

        if (nextText === "") {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, typingSpeed * 2);
        } else {
          typingTimeoutRef.current = window.setTimeout(() => {
            type();
          }, deletingSpeed);
        }
      }
    };

    typingTimeoutRef.current = window.setTimeout(() => {
      type();
    }, 100);

    return () => {
      isMountedRef.current = false;
      cleanup();
    };
  }, [
    rotatingPhrases,
    phraseIndex,
    displayText,
    staticPrefix,
    dynamicPart,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    isInitialType,
    isDeleting,
    reducedMotion,
    cleanup,
  ]);

  const [staticPart, dynamicDisplayPart] = (() => {
    if (isInitialType) {
      const prefixLen = staticPrefix.length;
      if (displayText.length <= prefixLen) {
        return [displayText, ""];
      }
      return [staticPrefix, displayText.slice(prefixLen)];
    }

    const currentPhrase = rotatingPhrases[phraseIndex];
    if (currentPhrase.startsWith("Hi, I am")) {
      const prefixLen = "Hi, I am ".length;
      if (displayText.length <= prefixLen) {
        return [displayText, ""];
      }
      return ["Hi, I am ", displayText.slice(prefixLen)];
    }
    return [displayText, ""];
  })();

  return (
    <span className={className}>
      <span style={{ color: "#1E293B" }}>{staticPart}</span>
      {dynamicDisplayPart && (
        <span style={{ color: accentColor }}>{dynamicDisplayPart}</span>
      )}
      {showCursor && !reducedMotion && <span className="typing-cursor" aria-hidden="true">|</span>}
      <style jsx>{`
        .typing-cursor {
          display: inline-block;
          width: 2px;
          height: 1.1em;
          background: currentColor;
          margin-left: 2px;
          animation: blink 1.06s steps(1) infinite;
          vertical-align: text-bottom;
        }
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </span>
  );
}