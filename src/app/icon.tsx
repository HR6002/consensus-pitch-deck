import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000",
          color: "#f2f2f2",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 22,
          fontWeight: 700,
          fontFamily: "Times New Roman, serif",
          border: "1px solid #2a2a2a",
          borderRadius: 4,
        }}
      >
        C
      </div>
    ),
    size,
  );
}
