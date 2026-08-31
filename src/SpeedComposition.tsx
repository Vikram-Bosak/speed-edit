import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Shake } from "./HelloWorld/Shake";
import { Caption } from "./HelloWorld/Caption";

// Mock IShowSpeed subtitles (Word-by-word timestamps)
const speedSubtitleWords = [
  { text: "OMG", startFrame: 5, endFrame: 15 },
  { text: "LOOK", startFrame: 16, endFrame: 25 },
  { text: "AT", startFrame: 26, endFrame: 35 },
  { text: "THAT", startFrame: 36, endFrame: 45 },
  { text: "SPEED!", startFrame: 46, endFrame: 70 },
  { text: "SIUUUU!", startFrame: 71, endFrame: 110, highlight: true },
  { text: "SUBSCRIBE", startFrame: 111, endFrame: 130 },
  { text: "NOW!", startFrame: 131, endFrame: 150 },
];

export const SpeedComposition: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b", overflow: "hidden" }}>
      {/* Visual background elements / gameplay or webcam */}
      <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        
        {/* Base Video container with Shake applied during peak SIUUUU sound at frame 70 */}
        <Shake triggerFrame={70} intensity={45}>
          <div
            style={{
              width: "100%",
              height: "100%",
              background: "linear-gradient(135deg, #1f1f1f 0%, #0d0d0d 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              border: "6px solid #e50914",
              borderRadius: "20px",
              boxSizing: "border-box",
            }}
          >
            {/* Mock Facecam overlay */}
            <div
              style={{
                width: "400px",
                height: "400px",
                borderRadius: "50%",
                border: "8px solid #ff4500",
                boxShadow: "0 0 30px #ff4500",
                background: "#000",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "120px",
                transform: frame >= 70 && frame < 90 ? "scale(1.2)" : "scale(1)",
                transition: "transform 0.1s ease",
              }}
            >
              😡
            </div>

            <div
              style={{
                marginTop: "40px",
                fontSize: "36px",
                color: "#e50914",
                fontFamily: "Impact",
                textTransform: "uppercase",
                letterSpacing: "4px",
              }}
            >
              Live Reaction
            </div>
          </div>
        </Shake>
      </AbsoluteFill>

      {/* Screen flash effect on SIUUU drop */}
      {frame >= 70 && frame <= 74 && (
        <AbsoluteFill
          style={{
            backgroundColor: "white",
            opacity: 0.8,
            zIndex: 9,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Speed Bouncy Captions */}
      <Caption words={speedSubtitleWords} />
    </AbsoluteFill>
  );
};
