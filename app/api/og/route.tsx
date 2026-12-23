import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const title = (new URL(request.url).searchParams.get("title") || "SEO Tools Directory").slice(0, 90);
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 76, backgroundColor: "#111c31", color: "white", borderTop: "18px solid #fb923c" }}>
      <div style={{ display: "flex", fontSize: 36, color: "#fdba74" }}>Awesome SEO Tools</div>
      <div style={{ display: "flex", fontSize: title.length > 50 ? 62 : 76, lineHeight: 1.15, fontWeight: 700 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 28, color: "#cbd5e1" }}>seo.chuhai.tools</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
