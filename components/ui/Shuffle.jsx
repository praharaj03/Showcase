"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import "./Shuffle.css";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function Shuffle({
  text,
  className = "",
  style,
  duration = 0.35,
  ease = "power3.out",
  threshold = 0.1,
  shuffleTimes = 2,
  animationMode = "evenodd",
  stagger = 0.03,
  scrambleCharset = SCRAMBLE_CHARS,
  triggerOnce = true,
  respectReducedMotion = true,
  triggerOnHover = true,
  textAlign = "center",
  color,
  accentColor = "#a78bfa",
  tag: Tag = "h2",
}) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const element = ref.current;
      if (!element || !text) return undefined;

      if (
        respectReducedMotion &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return undefined;
      }

      const split = new SplitText(element, {
        type: "chars",
        charsClass: "shuffle-char",
        reduceWhiteSpace: false,
      });
      const chars = split.chars ?? [];
      const originals = chars.map((char) => char.textContent ?? "");
      const rolls = Math.max(1, Math.floor(shuffleTimes));
      const alphabet = scrambleCharset || SCRAMBLE_CHARS;
      let timeline;

      const getOffsets = () => {
        if (animationMode === "sequence") {
          return chars.map((_, index) => index * stagger);
        }
        if (animationMode === "center") {
          const center = (chars.length - 1) / 2;
          return chars.map((_, index) => Math.abs(index - center) * stagger);
        }
        if (animationMode === "random") {
          return chars.map(() => Math.random() * stagger * chars.length);
        }

        const oddCount = Math.floor(chars.length / 2);
        const evenStart = oddCount
          ? (duration + Math.max(0, oddCount - 1) * stagger) * 0.7
          : 0;
        return chars.map((_, index) =>
          index % 2 === 1
            ? Math.floor(index / 2) * stagger
            : evenStart + (index / 2) * stagger,
        );
      };

      const play = () => {
        timeline?.kill();
        const offsets = getOffsets();
        timeline = gsap.timeline();

        chars.forEach((char, index) => {
          const original = originals[index];
          if (!original.trim()) return;

          const cell = gsap.timeline();
          for (let roll = 0; roll < rolls; roll++) {
            cell.call(() => {
              char.textContent =
                alphabet[Math.floor(Math.random() * alphabet.length)];
              if (accentColor) char.style.color = accentColor;
            });
            cell.fromTo(
              char,
              { yPercent: 45, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: duration / (rolls + 1),
                ease,
              },
            );
          }
          cell.call(() => {
            char.textContent = original;
            char.style.color = "";
          });
          cell.fromTo(
            char,
            { yPercent: 20, autoAlpha: 0.4 },
            { yPercent: 0, autoAlpha: 1, duration: duration / (rolls + 1), ease },
          );
          timeline.add(cell, offsets[index]);
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: element,
        start: `top ${Math.round((1 - threshold) * 100)}%`,
        once: triggerOnce,
        onEnter: play,
        onEnterBack: triggerOnce ? undefined : play,
      });
      if (triggerOnHover) element.addEventListener("mouseenter", play);

      return () => {
        trigger.kill();
        if (triggerOnHover) element.removeEventListener("mouseenter", play);
        split.revert();
      };
    },
    {
      dependencies: [
        text,
        duration,
        ease,
        threshold,
        shuffleTimes,
        animationMode,
        stagger,
        scrambleCharset,
        triggerOnce,
        respectReducedMotion,
        triggerOnHover,
        accentColor,
      ],
      scope: ref,
    },
  );

  return (
    <Tag
      ref={ref}
      className={`shuffle-parent ${className}`.trim()}
      style={{ textAlign, ...(color ? { color } : {}), ...style }}
      aria-label={text}
    >
      {text}
    </Tag>
  );
}
