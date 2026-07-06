import {AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";

import type {ReelConfig} from "../data/reels";

export function ClinicReel({config}: {config: ReelConfig}) {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const fade = spring({
    fps,
    frame,
    config: {
      damping: 14,
      stiffness: 90,
    },
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #fff9f2 0%, #efe0cf 100%)",
        color: "#1e1a17",
        fontFamily: "Manrope, sans-serif",
      }}
    >
      <AbsoluteFill style={{opacity: 0.18}}>
        <Img
          src={staticFile(config.heroImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${interpolate(frame, [0, 180], [1, 1.08])})`,
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background: "linear-gradient(180deg, rgba(18, 14, 12, 0.08), rgba(18, 14, 12, 0.55))",
        }}
      />

      <AbsoluteFill style={{padding: 72, justifyContent: "space-between"}}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#fffaf5",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          <span>Your Smile Clinic</span>
          <span>{config.address}</span>
        </div>

        <div style={{display: "grid", gap: 24, maxWidth: 980}}>
          <div
            style={{
              display: "inline-flex",
              width: "fit-content",
              padding: "10px 18px",
              borderRadius: 999,
              backgroundColor: `${config.accent}33`,
              color: "#fffaf5",
              fontSize: 24,
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: 2,
              opacity: fade,
            }}
          >
            Premium dental growth reel
          </div>
          <div
            style={{
              fontFamily: "Cormorant Garamond, serif",
              fontSize: 110,
              lineHeight: 0.9,
              color: "#fffaf5",
              transform: `translateY(${interpolate(fade, [0, 1], [40, 0])}px)`,
            }}
          >
            {config.hook}
          </div>
        </div>

        <div style={{display: "grid", gap: 18}}>
          {config.scenes.map((scene, index) => (
            <Sequence from={index * 45} durationInFrames={110} key={scene.title}>
              <div
                style={{
                  width: "72%",
                  padding: "24px 28px",
                  borderRadius: 30,
                  background: "rgba(255, 248, 242, 0.82)",
                  boxShadow: "0 28px 80px rgba(56, 36, 22, 0.18)",
                  transform: `translateY(${interpolate(frame - index * 45, [0, 20], [32, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  })}px)`,
                }}
              >
                <div style={{fontSize: 38, fontWeight: 800, marginBottom: 10}}>{scene.title}</div>
                <div style={{fontSize: 28, lineHeight: 1.4, color: "#5f5249"}}>{scene.copy}</div>
              </div>
            </Sequence>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
            color: "#fffaf5",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              padding: "18px 28px",
              borderRadius: 999,
              background: config.accent,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            {config.cta}
          </div>
          <div style={{fontSize: 28, fontWeight: 700}}>{config.phone}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
