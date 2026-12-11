"use client";
import { Satin } from "./satin";
export default function Demo() {
  return (
    <main
      style={{
        width: "100%",
        minHeight: "100svh",
        display: "grid",
        placeItems: "center",
        background: "#e4e2de",
        color: "#1c1a18",
        padding: 20,
      }}
    >
      <div style={{ width: "min(36rem,92vw)", aspectRatio: "4 / 5" }}>
        <Satin
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85"
          alt="Portrait printed on satin"
          gather={0.6}
          sheen={0.8}
        />
      </div>
    </main>
  );
}
