import { ImageResponse } from "next/og"

export const alt = "Tanisha Naik is a design engineer & tech artist, designing for product and growth at early stage startups."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const WORDS: [string, boolean][] = [
  ..."tanisha naik".split(" ").map((w): [string, boolean] => [w, true]),
  ..."is a design engineer & tech artist, designing for product and growth at".split(" ").map((w): [string, boolean] => [w, false]),
  ..."early stage startups.".split(" ").map((w): [string, boolean] => [w, true]),
]

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "64px 72px",
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: "#737373" }}>
          <span style={{ color: "#111111", fontWeight: 700, letterSpacing: "-0.04em" }}>tanisha naik</span>
          <span>tanishanaik.com</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ display: "flex", flexWrap: "wrap", columnGap: 16, fontSize: 64, lineHeight: 1.12, letterSpacing: "-0.03em", color: "#9a9a9a" }}>
            {WORDS.map(([w, dark], i) => (
              <span key={i} style={{ color: dark ? "#111111" : "#9a9a9a" }}>
                {w}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#737373" }}>
            design @ truemarkets · building toliveby studio
          </div>
        </div>
      </div>
    ),
    size
  )
}
