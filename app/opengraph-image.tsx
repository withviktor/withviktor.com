import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// The preview card shown when the site is shared (iMessage, Slack, X, LinkedIn…).
export const alt = `${site.name}, software engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 110px",
          background: "#ffffff",
          color: "#1d1d1f",
        }}
      >
        <img src={src} alt="" width={128} height={128} style={{ borderRadius: 9999 }} />
        <div style={{ marginTop: 48, fontSize: 76, fontWeight: 600, letterSpacing: "-0.035em" }}>
          {site.name}
        </div>
        <div style={{ marginTop: 14, fontSize: 36, color: "#6e6e73", letterSpacing: "-0.01em" }}>
          Software engineer building Hej Studio and my own apps.
        </div>
        <div style={{ marginTop: 56, fontSize: 26, color: "#86868b" }}>withviktor.com</div>
      </div>
    ),
    size,
  );
}
