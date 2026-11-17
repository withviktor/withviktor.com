import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The favicon: the avatar photo, cropped to a circle.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const photo = await readFile(join(process.cwd(), "public/avatar.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex" }}>
        <img src={src} alt="" width={64} height={64} style={{ borderRadius: 9999 }} />
      </div>
    ),
    size,
  );
}
