"use client";

import { useRef } from "react";
import "./TiltedCard.css";

export default function TiltedCard({
  children,
  className = "",
  rotateAmplitude = 12,
  scaleOnHover = 1.03,
  glare = 0.35,
}) {
  const bodyRef = useRef(null);

  function handlePointerMove(event) {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;

    const body = bodyRef.current;
    if (!body) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    const rotateX = (0.5 - y) * rotateAmplitude * 2;
    const rotateY = (x - 0.5) * rotateAmplitude * 2;

    body.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${scaleOnHover})`;
    body.style.setProperty("--tilt-glare-x", `${x * 100}%`);
    body.style.setProperty("--tilt-glare-y", `${y * 100}%`);
    body.style.setProperty("--tilt-glare", glare);
  }

  function handlePointerLeave() {
    const body = bodyRef.current;
    if (!body) return;

    body.style.transform = "rotateX(0deg) rotateY(0deg) scale(1)";
    body.style.setProperty("--tilt-glare", "0");
  }

  return (
    <div
      className={`tilted-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div ref={bodyRef} className="tilted-card__body">
        {children}
        <span className="tilted-card__glare" aria-hidden="true" />
      </div>
    </div>
  );
}
