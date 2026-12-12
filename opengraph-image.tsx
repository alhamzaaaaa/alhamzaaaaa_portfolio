import { ImageResponse } from "next/og";
export const alt = "Ameer Hamza Ansari, Full Stack Developer and AI Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#161B26", color: "#E8ECF2" }}>
      <div style={{ fontSize: 88, fontWeight: 700 }}>Ameer Hamza Ansari</div>
      <div style={{ fontSize: 40, marginTop: 24, color: "#8FB4FF" }}>Full Stack Developer · AI Automation Engineer</div>
    </div>), size);
}
