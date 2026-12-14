import { ImageResponse } from "next/og";

export const alt = "EVInstallConnect — Find Trusted UK EV Charger Installers";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#051919",
          color: "#FFFFFF",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              backgroundColor: "#56DFCF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#051919",
              fontSize: "30px",
              fontWeight: 800,
            }}
          >
            ⚡
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            EVInstallConnect
          </div>
          <div
            style={{
              marginLeft: "auto",
              backgroundColor: "#ADEED9",
              color: "#051919",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            United Kingdom
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
            }}
          >
            Find Trusted UK EV Charger Installers Near You
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#ADEED9",
              maxWidth: "880px",
              lineHeight: 1.4,
            }}
          >
            Four-tier independent electrical verification, regional DNO guidance,
            and max 3 postcode-matched quotes.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "28px",
            fontSize: "20px",
            color: "rgba(255,255,255,0.78)",
          }}
        >
          <span>NICEIC · NAPIT · ECA · SELECT · OZEV</span>
          <span style={{ marginLeft: "auto", color: "#56DFCF", fontWeight: 700 }}>
            evinstallconnect.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
