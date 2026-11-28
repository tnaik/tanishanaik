import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"

export const OG_SIZE = { width: 1200, height: 630 }
export const OG_ALT = "Tanisha Naik: a collage of design, creative code and case study work"

const TILES = [
  "titan-radio-poster.jpg",
  "rays-poster.jpg",
  "featured-infilla.jpg",
  "featured-memorybox.jpg",
  "thumb-aifa.jpg",
  "infilla-ui.jpg",
  "tu_1.jpg",
  "acm_pres2.jpg",
]

const read = (...p: string[]) => readFile(path.join(process.cwd(), ...p))

export async function renderOgImage() {
  const [bold, regular, ...tiles] = await Promise.all([
    read("assets/fonts/Inter-Bold.otf"),
    read("assets/fonts/Inter-Regular.otf"),
    ...TILES.map((t) => read("public/assets/site", t)),
  ])
  const srcs = tiles.map((b) => `data:image/jpeg;base64,${b.toString("base64")}`)
  const TILE_W = 300
  const TILE_H = 232

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#ffffff", fontFamily: "Inter" }}>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 166, padding: "0 40px 26px" }}>
          <span style={{ fontSize: 96, lineHeight: 1, fontWeight: 700, letterSpacing: "-0.055em", color: "#111111" }}>tanisha naik</span>
          <span style={{ fontSize: 24, fontWeight: 400, color: "#737373", paddingBottom: 8 }}>design engineer & tech artist</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", width: 1200, height: TILE_H * 2 }}>
          {srcs.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
            <img key={i} src={src} width={TILE_W} height={TILE_H} style={{ width: TILE_W, height: TILE_H, objectFit: "cover" }} />
          ))}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Inter", data: bold, weight: 700, style: "normal" },
        { name: "Inter", data: regular, weight: 400, style: "normal" },
      ],
    }
  )
}
