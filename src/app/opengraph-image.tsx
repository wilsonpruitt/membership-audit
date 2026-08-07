import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "The membership audit — a free guide for United Methodist churches";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Satori needs real font data; it cannot use the webfont next/font serves to the
// browser. See src/assets/fonts/README.md.
function font(file: string) {
  return fs.readFileSync(path.join(process.cwd(), "src/assets/fonts", file));
}

export default async function Image() {
  // Static instances of the brand variable fonts — Satori cannot parse variable
  // fonts, and chokes on the older OTF cuts' substitution tables.
  const garamond = font("EBGaramond-Medium.ttf");
  const garamondItalic = font("EBGaramond-Italic.ttf");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          background: "#F7F3EC",
          fontFamily: "EB Garamond",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            background: "#FBF8F1",
            border: "1px solid #E7E2D7",
            borderRadius: 14,
            padding: "56px 64px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            {/* Book-plate rule. EB Garamond's ¶ is a calligraphic capitulum that
                reads as a stray letter at this size, so the mark is a rule. */}
            <div
              style={{
                display: "flex",
                width: 96,
                height: 3,
                background: "#C9A86A",
                marginBottom: 34,
              }}
            />
            <div
              style={{
                fontSize: 86,
                lineHeight: 1.05,
                color: "#2C3E4A",
                letterSpacing: 0.2,
              }}
            >
              The membership audit
            </div>
            <div
              style={{
                fontSize: 38,
                lineHeight: 1.3,
                fontStyle: "italic",
                color: "#5B6B76",
                marginTop: 18,
              }}
            >
              The one your church is already required to run.
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 29,
                lineHeight: 1.45,
                color: "#54595E",
                marginTop: 34,
                maxWidth: 830,
              }}
            >
              {/* Thin space (U+2009): Garamond's pilcrow otherwise collides with
                  the numeral. */}
              What ¶&#8201;231 asks of you, which removal path applies to whom, and
              the letters to send.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                fontSize: 27,
                color: "#54595E",
                borderTop: "1px solid #E7E2D7",
                paddingTop: 24,
              }}
            >
              <div style={{ display: "flex" }}>
                A free guide for United Methodist churches
              </div>
              <div style={{ display: "flex", color: "#2C3E4A" }}>
                memberaudit.wrootlabs.com
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        // Declared at 400 because unstyled text defaults to weight 400; the file
        // itself is the 500 instance. Declaring it 500 makes Satori fall through to
        // the italic face for all roman text.
        { name: "EB Garamond", data: garamond, style: "normal", weight: 400 },
        {
          name: "EB Garamond",
          data: garamondItalic,
          style: "italic",
          weight: 400,
        },
      ],
    }
  );
}
