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
          backgroundColor: "#FAFDFC",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(173, 238, 217, 0.55), transparent 65%)",
        }}
      >
        <svg
          width="126"
          height="126"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M10.5 7H34L30.5 13.5H7L10.5 7Z" fill="#051919" />
          <path d="M13 16.75H36L32.5 23.25H9.5L13 16.75Z" fill="#0ABAB5" />
          <path d="M7.5 26.5H29L25.5 33H4L7.5 26.5Z" fill="#051919" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
