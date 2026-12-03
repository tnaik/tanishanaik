export type Icon = { viewBox: string; paths: string }

export type Media = {
  type: "image" | "video"
  src: string
  alt: string
  caption?: string | null
  aspect?: string
  fit?: string
  maxH?: string
  bg?: string
  pos?: string
  poster?: string
  zoom?: boolean
}

export type Block =
  | { kind: "divider"; word: string; sub: string }
  | { kind: "section"; num: string; title: string; lede?: string; paragraphs: string[] }
  | { kind: "stats" }
  | { kind: "figure"; media: Media }
  | { kind: "grid"; cols: number; items: Media[] }
  | { kind: "quote"; label: string; text: string; cite: string | null; big: boolean }
  | { kind: "list"; title: string; items: { text: string; num?: string; icon?: Icon; color?: string }[] }
  | { kind: "cards"; cards: { title: string; body: string; color?: string | null; icon?: Icon; num?: string }[] }
  | { kind: "columns"; columns: { title: string; items: string[] }[] }
  | { kind: "next"; label: string; title: string; href: string }

export type CaseStudyData = {
  kicker: string
  title: string
  dek: string
  tags: string
  meta: [string, string][]
  hero?: Media
  blocks: Block[]
}
