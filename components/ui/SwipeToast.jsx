"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import "./SwipeToast.css";

const EASE_OUT = [0.23, 1, 0.32, 1];
const FLICK = 0.11;
const DEAD_ZONE = 3;
const RESIST_PX = 24;
const COLLAPSE_MS = 200;
const EXIT = 0.7;
const BURN = [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }];
const HAS_STARTING_STYLE =
  typeof window !== "undefined" && "CSSStartingStyleRule" in window;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const rubberband = (over, dim, c = 0.55) =>
  (over * dim * c) / (dim + c * Math.abs(over));
const velocityOf = (history) => {
  if (history.length < 2) return 0;
  const [startTime, startY] = history[0];
  const [endTime, endY] = history[history.length - 1];
  return performance.now() - endTime > 100
    ? 0
    : (endY - startY) / Math.max(1, endTime - startTime);
};

export default function SwipeToast({
  title = "File archived",
  description = "",
  icon,
  actionLabel = "",
  onAction,
  open = true,
  onClose,
  background = "#27272a",
  color = "#f5f5f5",
  fuseColor = "#f5a524",
  width = 356,
  radius = 12,
  slideMs = 400,
  settleBounce = 0.2,
  swipeDistance = 40,
  duration = 4000,
  fuse = "bottom",
  pauseOnHover = true,
  closeButton = false,
  inline = false,
  dismissible = true,
  className = "",
}) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState("open");
  const [instant, setInstant] = useState(false);
  const [mounted, setMounted] = useState(HAS_STARTING_STYLE);
  const cardRef = useRef(null);
  const fuseRef = useRef(null);
  const anim = useRef(null);
  const drag = useRef(null);
  const flags = useRef({
    hover: false,
    interacting: false,
    focus: false,
    hidden: false,
  });
  const lastInput = useRef("pointer");
  const pendingClose = useRef(null);
  const closeTimer = useRef(undefined);
  const leaving = useRef(false);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const latest = useRef({});
  latest.current = { onClose, onAction, slideMs, inline };

  const y = useMotionValue(0);
  const fade = useMotionValue(1);
  const transform = useTransform(y, (value) => `translateY(${value}px)`);

  const syncFuse = () => {
    const animation = anim.current;
    if (!animation) return;
    const currentFlags = flags.current;
    if (
      currentFlags.hover ||
      currentFlags.interacting ||
      currentFlags.focus ||
      currentFlags.hidden
    ) {
      animation.pause();
    } else if (animation.playState === "paused") {
      animation.play();
    }
  };

  const finish = (reason) => {
    setPhase("gone");
    leaving.current = false;
    if (latest.current.inline) {
      closeTimer.current = setTimeout(
        () => latest.current.onClose?.(reason),
        COLLAPSE_MS,
      );
    } else {
      latest.current.onClose?.(reason);
    }
  };

  const close = (reason) => {
    if (phaseRef.current !== "open" || leaving.current) return;
    if (drag.current) {
      pendingClose.current = reason;
      return;
    }
    anim.current?.pause();
    const immediate =
      reason === "escape" ||
      ((reason === "action" || reason === "close") &&
        lastInput.current === "keyboard");
    setInstant(immediate);
    setPhase("closing");
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(
      () => finish(reason),
      immediate ? 0 : latest.current.slideMs * EXIT + 60,
    );
  };

  const rescue = () => {
    clearTimeout(closeTimer.current);
    setInstant(false);
    y.set(0);
    fade.set(1);
    setPhase("open");
  };

  useEffect(() => {
    if (!open) close("programmatic");
    else if (phaseRef.current !== "open") rescue();
    // State changes here are driven by the controlled open prop.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!HAS_STARTING_STYLE) {
      const frame = requestAnimationFrame(() => setMounted(true));
      return () => cancelAnimationFrame(frame);
    }
  }, []);

  useEffect(() => {
    if (phase !== "open" || duration <= 0 || !fuseRef.current) return undefined;
    anim.current?.cancel();
    const animation = fuseRef.current.animate(BURN, {
      duration,
      easing: "linear",
      fill: "forwards",
    });
    animation.onfinish = () => close("timeout");
    anim.current = animation;
    syncFuse();
    return () => {
      animation.onfinish = null;
      animation.pause();
    };
    // Keep the fuse animation alive across renders; close reads current callbacks through refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, duration]);

  useEffect(() => {
    if (!pauseOnHover) {
      flags.current.hover = false;
      syncFuse();
    }
  }, [pauseOnHover]);

  useEffect(() => {
    const onVisibility = () => {
      flags.current.hidden = document.hidden;
      syncFuse();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      clearTimeout(closeTimer.current);
      anim.current?.cancel();
    };
  }, []);

  const swipeOut = (distance, velocity) => {
    anim.current?.pause();
    leaving.current = true;
    pendingClose.current = null;
    if (!reduce && cardRef.current) {
      animate(y, distance + cardRef.current.offsetHeight, {
        type: "spring",
        duration: 0.3,
        bounce: 0,
        velocity: velocity * 1000,
      });
    }
    animate(fade, 0, { duration: 0.2, ease: EASE_OUT }).then(() =>
      finish("swipe"),
    );
  };

  const onPointerDown = (event) => {
    lastInput.current = "pointer";
    if (
      event.button !== 0 ||
      !dismissible ||
      drag.current ||
      leaving.current ||
      event.target.closest("button")
    ) {
      return;
    }
    if (phaseRef.current === "closing") rescue();
    cardRef.current?.setPointerCapture(event.pointerId);
    y.stop();
    drag.current = {
      id: event.pointerId,
      startY: event.clientY,
      grab: null,
      moved: false,
      history: [[performance.now(), y.get()]],
    };
    flags.current.interacting = true;
    syncFuse();
  };

  const onPointerMove = (event) => {
    const currentDrag = drag.current;
    if (!currentDrag || currentDrag.id !== event.pointerId) return;
    if (currentDrag.grab === null) {
      if (Math.abs(event.clientY - currentDrag.startY) < DEAD_ZONE) return;
      currentDrag.grab = event.clientY - y.get();
      if (cardRef.current) cardRef.current.dataset.swiping = "";
    }
    const raw = event.clientY - currentDrag.grab;
    const next = raw >= 0 ? raw : rubberband(raw, RESIST_PX);
    y.set(next);
    currentDrag.moved = true;
    currentDrag.history.push([performance.now(), next]);
    if (currentDrag.history.length > 4) currentDrag.history.shift();
  };

  const onPointerUp = (event) => {
    const currentDrag = drag.current;
    if (!currentDrag || currentDrag.id !== event.pointerId) return;
    drag.current = null;
    if (cardRef.current) delete cardRef.current.dataset.swiping;
    if (cardRef.current?.hasPointerCapture(event.pointerId)) {
      cardRef.current.releasePointerCapture(event.pointerId);
    }
    flags.current.interacting = false;
    const distance = y.get();
    const velocity = velocityOf(currentDrag.history);
    if (
      distance > 0 &&
      (velocity > FLICK || (distance >= swipeDistance && velocity >= 0))
    ) {
      swipeOut(distance, velocity);
      return;
    }
    if (currentDrag.moved) {
      animate(
        y,
        0,
        reduce
          ? { duration: 0.2, ease: EASE_OUT }
          : {
              type: "spring",
              duration: 0.5,
              bounce: settleBounce,
              velocity: velocity * 1000,
            },
      );
    }
    const queuedClose = pendingClose.current;
    pendingClose.current = null;
    if (queuedClose) close(queuedClose);
    else syncFuse();
  };

  return (
    <div
      className={`swipe-toast${className ? ` ${className}` : ""}`}
      data-phase={phase}
      data-inline={inline ? "true" : "false"}
      data-fuse={duration > 0 ? fuse : "none"}
      data-dismissible={dismissible ? "true" : "false"}
      data-instant={instant ? "" : undefined}
      data-mounted={mounted ? "true" : "false"}
      style={{
        "--st-bg": background,
        "--st-ink": color,
        "--st-fuse": fuseColor,
        "--st-w": `${width}px`,
        "--st-radius": `${radius}px`,
        "--st-slide": `${slideMs}ms`,
        "--st-gap": "10px",
      }}
    >
      <div className="swipe-toast__gate">
        <div className="swipe-toast__lift">
          <motion.div
            ref={cardRef}
            className="swipe-toast__card"
            role="status"
            aria-live="polite"
            aria-atomic="true"
            tabIndex={0}
            style={{ transform, opacity: fade }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerEnter={(event) => {
              if (pauseOnHover && event.pointerType === "mouse") {
                flags.current.hover = true;
                syncFuse();
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                flags.current.hover = false;
                syncFuse();
              }
            }}
            onFocus={() => {
              flags.current.focus = true;
              syncFuse();
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                flags.current.focus = false;
                syncFuse();
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                lastInput.current = "keyboard";
              }
              if (event.key === "Escape" && dismissible) {
                event.stopPropagation();
                close("escape");
              }
            }}
          >
            {icon ? (
              <span className="swipe-toast__icon" aria-hidden="true">
                {icon}
              </span>
            ) : null}
            <span className="swipe-toast__body">
              <span className="swipe-toast__title">{title}</span>
              {description ? (
                <span className="swipe-toast__desc">{description}</span>
              ) : null}
            </span>
            {actionLabel ? (
              <button
                type="button"
                className="swipe-toast__action"
                onClick={() => {
                  latest.current.onAction?.();
                  close("action");
                }}
              >
                {actionLabel}
              </button>
            ) : null}
            {closeButton ? (
              <button
                type="button"
                className="swipe-toast__close"
                aria-label="Close"
                onClick={() => close("close")}
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={12}
                  strokeWidth={2.5}
                />
              </button>
            ) : null}
            <i ref={fuseRef} className="swipe-toast__fuse" aria-hidden="true" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
