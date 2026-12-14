import { ImageResponse } from "next/og";
export const alt = "Ameer Hamza Ansari, Full Stack Developer and AI Automation Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function OG() {
  return new ImageResponse(
    (<div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#F7E5C1", color: "#1C393F" }}>
      <div style={{ fontSize: 88, fontWeight: 700 }}>Ameer Hamza Ansari</div>
      <div style={{ fontSize: 40, marginTop: 24, color: "#5F6B4F" }}>Full Stack Developer · AI Automation Engineer</div>
    </div>), size);
}
