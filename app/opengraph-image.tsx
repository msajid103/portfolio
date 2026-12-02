import { ImageResponse } from "next/og";

export const alt = "Muhammad Sajid, freelance full-stack developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", background: "#f3efe7", color: "#161513",
          display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72,
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#5a564e" }}>
          Muhammad Sajid / Islamabad
        </div>
        <div style={{ fontSize: 88, lineHeight: 1.02, display: "flex", flexWrap: "wrap" }}>
          Stripe billing, admin panels and AI chat for SaaS teams.
        </div>
        <div style={{ width: 120, height: 8, background: "#c2310b" }} />
      </div>
    ),
    size,
  );
}
