"use client";

import { useState, useEffect } from "react";

const FULL_TEXT = "Hi, I'm Nami";
const BLINK_CYCLES = 2;       // how many full blinks before typing starts
const BLINK_INTERVAL = 500;   // ms per blink half-cycle
const TYPE_INTERVAL = 80;     // ms per character

export default function TypingHeadline() {
  const [displayed, setDisplayed] = useState("");
  const [cursorVisible, setCursorVisible] = useState(true);
  const [typing, setTyping] = useState(false);
  const [done, setDone] = useState(false);

  // Phase 1: blink cursor before typing
  useEffect(() => {
    let blinks = 0;
    const id = setInterval(() => {
      setCursorVisible((v) => !v);
      blinks++;
      if (blinks >= BLINK_CYCLES * 2) {
        clearInterval(id);
        setCursorVisible(true);
        setTyping(true);
      }
    }, BLINK_INTERVAL);
    return () => clearInterval(id);
  }, []);

  // Phase 2: type out letters
  useEffect(() => {
    if (!typing) return;
    if (displayed.length === FULL_TEXT.length) {
      // blink a few more times then freeze
      let blinks = 0;
      const id = setInterval(() => {
        setCursorVisible((v) => !v);
        blinks++;
        if (blinks >= BLINK_CYCLES * 2) {
          clearInterval(id);
          setCursorVisible(false);
          setDone(true);
        }
      }, BLINK_INTERVAL);
      return () => clearInterval(id);
    }

    const id = setTimeout(() => {
      setDisplayed(FULL_TEXT.slice(0, displayed.length + 1));
    }, TYPE_INTERVAL);
    return () => clearTimeout(id);
  }, [typing, displayed]);

  return (
    <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-6">
      {displayed.split(/(Nami)/).map((part, i) =>
        part === "Nami" ? (
          <span key={i} className="text-accent">{part}</span>
        ) : (
          part
        )
      )}
      {!done && (
        <span
          aria-hidden
          className={`inline-block w-[3px] h-[0.85em] ml-1 align-middle bg-accent rounded-sm transition-opacity duration-75 ${
            cursorVisible ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </h1>
  );
}
