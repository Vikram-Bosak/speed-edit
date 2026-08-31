import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface ShakeProps {
  children: React.ReactNode;
  triggerFrame: number;
  intensity?: number;
}

export const Shake: React.FC<ShakeProps> = ({
  children,
  triggerFrame,
  intensity = 30,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Trigger spring when the current frame passes the trigger frame
  const relativeFrame = frame - triggerFrame;

  const shakeSpring = spring({
    frame: relativeFrame,
    fps,
    config: {
      damping: 5,
      stiffness: 100,
      mass: 0.5,
    },
  });

  // Calculate random-like high speed oscillations based on spring decay
  let translateX = 0;
  let translateY = 0;
  let scale = 1;

  if (relativeFrame >= 0 && relativeFrame < 30) {
    // Diminishing shake amplitude
    const amplitude = (1 - shakeSpring) * intensity;
    const speed = 1.8;
    translateX = Math.sin(relativeFrame * speed) * amplitude;
    translateY = Math.cos(relativeFrame * speed * 1.5) * amplitude;
    
    // Add aggressive zoom-in during shake
    scale = interpolate(shakeSpring, [0, 0.1, 1], [1, 1.15, 1]);
  }

  return (
    <div
      style={{
        transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale})`,
        width: "100%",
        height: "100%",
      }}
    >
      {children}
    </div>
  );
};
