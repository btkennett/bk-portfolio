import { ImageResponse } from "next/og";
import { formatEditionDateForOg } from "@/lib/masthead";

export const alt = "Brian Kennett — Operator. Builder. Systems for local media.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori in @vercel/og only supports static TTF/OTF/WOFF — not WOFF2, not multi-axis
// variable fonts. Google Fonts serves a pre-instanced static TTF when the request
// comes from a User-Agent that predates woff2 (older Android, curl, Java, etc).
const LEGACY_UA = "curl/7.64.1";

async function loadGoogleFontTTF(
  family: string,
  weight: number
): Promise<ArrayBuffer> {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(
    family
  )}:wght@${weight}&display=block`;
  const css = await fetch(cssUrl, {
    headers: { "User-Agent": LEGACY_UA },
  }).then((r) => r.text());

  const match = css.match(/src:\s*url\(([^)]+)\)\s*format\('truetype'\)/);
  if (!match) {
    throw new Error(
      `Failed to resolve a TTF URL for ${family} ${weight}. CSS was:\n${css}`
    );
  }

  return await fetch(match[1], {
    headers: { "User-Agent": LEGACY_UA },
  }).then((r) => r.arrayBuffer());
}

export default async function Image() {
  const fraunces = await loadGoogleFontTTF("Fraunces", 500);
  const edition = formatEditionDateForOg(new Date());

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#F4F2EC",
          color: "#111111",
          padding: "48px 72px",
          fontFamily: "Fraunces",
        }}
      >
        {/* Masthead meta strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            textTransform: "uppercase",
            letterSpacing: "0.22em",
            color: "#4A4843",
          }}
        >
          <div style={{ display: "flex" }}>
            <span style={{ color: "#111111" }}>BRIAN KENNETT</span>
            <span style={{ margin: "0 12px", color: "#8A8780" }}>·</span>
            <span>OPERATOR · BUILDER</span>
          </div>
          <div style={{ display: "flex" }}>
            <span>VOL. VII</span>
            <span style={{ color: "#B23A1F", margin: "0 12px" }}>№ {edition}</span>
            <span style={{ color: "#8A8780" }}>·</span>
            <span style={{ marginLeft: 12 }}>MINNEAPOLIS</span>
          </div>
        </div>

        {/* Double rule */}
        <div style={{ display: "flex", height: 3, background: "#111111", marginTop: 16 }} />
        <div style={{ display: "flex", height: 1, background: "#111111", marginTop: 4 }} />

        {/* Main content area */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "center",
          }}
        >
          {/* Hairline accent mark above wordmark */}
          <div
            style={{
              display: "flex",
              height: 4,
              width: 88,
              background: "#B23A1F",
              marginBottom: 28,
            }}
          />

          {/* Stacked wordmark in Fraunces */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              lineHeight: 0.88,
              letterSpacing: "-0.04em",
              color: "#111111",
            }}
          >
            <div style={{ display: "flex", fontSize: 196, fontWeight: 500 }}>
              Brian
            </div>
            <div style={{ display: "flex", fontSize: 196, fontWeight: 500 }}>
              Kennett
            </div>
          </div>

          {/* Dek */}
          <div
            style={{
              display: "flex",
              fontSize: 28,
              color: "#4A4843",
              lineHeight: 1.3,
              marginTop: 36,
              maxWidth: 940,
            }}
          >
            Twenty years on the commercial side of local media — now building
            the software the business actually needs.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal",
          weight: 500,
        },
      ],
    }
  );
}
