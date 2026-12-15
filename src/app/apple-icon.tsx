import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#051919",
          borderRadius: "40px",
        }}
      >
        <svg
          width="148"
          height="148"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="3"
            y="3"
            width="58"
            height="58"
            rx="13"
            stroke="#56DFCF"
            strokeOpacity="0.32"
            strokeWidth="2"
          />
          <path
            d="M17 24C17 17.9249 21.9249 13 28 13H36C42.0751 13 47 17.9249 47 24V31C47 40.3888 39.8 48.2 32 51C24.2 48.2 17 40.3888 17 31V24Z"
            stroke="#ADEED9"
            strokeOpacity="0.52"
            strokeWidth="2.5"
          />
          <circle cx="24" cy="22" r="2.6" fill="#ADEED9" />
          <circle cx="40" cy="22" r="2.6" fill="#ADEED9" />
          <path
            d="M34.8 18.5L23.5 33.8H31.8L29.2 45.5L40.5 30.2H32.2L34.8 18.5Z"
            fill="#56DFCF"
          />
        </svg>
      </div>
    ),
    { ...size }
  );
}
