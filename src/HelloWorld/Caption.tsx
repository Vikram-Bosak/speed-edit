import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Word {
  text: string;
  startFrame: number;
  endFrame: number;
  highlight?: boolean;
}

interface CaptionProps {
  words: Word[];
}

export const Caption: React.FC<CaptionProps> = ({ words }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Find the active word at the current frame
  const activeWordIndex = words.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  );

  return (
    <div
      style={{
        position: "absolute",
        bottom: 250,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        padding: "0 40px",
        fontFamily: "'Impact', 'Arial Black', sans-serif",
        fontSize: "64px",
        textTransform: "uppercase",
        textAlign: "center",
        pointerEvents: "none",
        zIndex: 10,
      }}
    >
      {words.map((word, index) => {
        const isActive = index === activeWordIndex;
        const relativeFrame = frame - word.startFrame;

        // Apply a bouncy pop-up spring animation to the active word
        const scaleSpring = spring({
          frame: relativeFrame,
          fps,
          config: {
            damping: 10,
            stiffness: 200,
            mass: 0.5,
          },
        });

        const isVisible = frame >= word.startFrame - 10 && frame <= word.endFrame + 10;
        if (!isVisible) return null;

        const scale = isActive ? 1 + (scaleSpring * 0.3) : 1;
        const color = isActive ? "#FFD700" : "#FFFFFF"; // Gold for active word, white for others

        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              margin: "0 10px",
              transform: `scale(${scale})`,
              color,
              textShadow: "4px 4px 0px #000, -4px -4px 0px #000, 4px -4px 0px #000, -4px 4px 0px #000",
              transition: "color 0.1s ease",
            }}
          >
            {word.text}
          </span>
        );
      })}
    </div>
  );
};
