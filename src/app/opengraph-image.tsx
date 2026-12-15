import { ImageResponse } from "next/og";

export const alt =
  "EVInstallConnect — Independent UK EV Charger Installer Directory";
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
          backgroundImage:
            "radial-gradient(circle at 86% 14%, rgba(86, 223, 207, 0.22), transparent 44%), radial-gradient(circle at 12% 88%, rgba(173, 238, 217, 0.14), transparent 40%)",
          color: "#FFFFFF",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand Row */}
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "58px",
              height: "58px",
              borderRadius: "16px",
              backgroundColor: "#072E2D",
              border: "2px solid rgba(86, 223, 207, 0.45)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="38"
              height="38"
              viewBox="0 0 64 64"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M17 24C17 17.9249 21.9249 13 28 13H36C42.0751 13 47 17.9249 47 24V31C47 40.3888 39.8 48.2 32 51C24.2 48.2 17 40.3888 17 31V24Z"
                stroke="#ADEED9"
                strokeOpacity="0.6"
                strokeWidth="3"
              />
              <circle cx="24" cy="22" r="3" fill="#ADEED9" />
              <circle cx="40" cy="22" r="3" fill="#ADEED9" />
              <path
                d="M34.8 18.5L23.5 33.8H31.8L29.2 45.5L40.5 30.2H32.2L34.8 18.5Z"
                fill="#56DFCF"
              />
            </svg>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", fontSize: "30px", fontWeight: 800, letterSpacing: "-0.03em" }}>
            <span style={{ color: "#FFFFFF" }}>EVInstall</span>
            <span style={{ color: "#56DFCF" }}>Connect</span>
          </div>
          <div
            style={{
              marginLeft: "auto",
              backgroundColor: "#ADEED9",
              color: "#051919",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "19px",
              fontWeight: 700,
              display: "flex",
            }}
          >
            25 UK City Hubs · All 4 Nations
          </div>
        </div>

        {/* Center Editorial Headline + Right Proof Card */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: "40px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              maxWidth: "740px",
            }}
          >
            <div
              style={{
                fontSize: "62px",
                fontWeight: 800,
                lineHeight: 1.04,
                letterSpacing: "-0.04em",
                color: "#FFFFFF",
              }}
            >
              Find Trusted UK EV Charger Installers Near You
            </div>
            <div
              style={{
                fontSize: "24px",
                color: "#ADEED9",
                lineHeight: 1.4,
              }}
            >
              Independent 4-tier verification, regional UK DNO guidance, and up
              to 3 postcode-matched quotes.
            </div>
          </div>

          <div
            style={{
              width: "290px",
              borderRadius: "24px",
              backgroundColor: "#FFEDF3",
              color: "#051919",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div style={{ fontSize: "15px", fontWeight: 700, opacity: 0.72 }}>
              Verification Standard
            </div>
            <div style={{ fontSize: "26px", fontWeight: 800, lineHeight: 1.15 }}>
              Zero Pay-to-Win Badges
            </div>
            <div style={{ fontSize: "15px", lineHeight: 1.4, opacity: 0.85 }}>
              NICEIC · NAPIT · ECA · SELECT · OZEV · TrustMark
            </div>
          </div>
        </div>

        {/* Footer Meta Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "19px",
            color: "rgba(255,255,255,0.8)",
          }}
        >
          <span>BS 7671 Compliant Contractors · Home, Solar &amp; Workplace</span>
          <span style={{ color: "#56DFCF", fontWeight: 800 }}>
            evinstallconnect.com
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
