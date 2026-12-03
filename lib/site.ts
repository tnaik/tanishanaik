export const SITE_URL = "https://tanishanaik.com"
export const RESUME_URL = "/NaikTanishaResume_.pdf"
export const LINKEDIN_URL = "https://www.linkedin.com/in/tanishanaik/"
export const X_URL = "https://x.com/rena1ssance9irl"

export type OverlayKey = "radio" | "afterimage"

export const OVERLAYS: Record<OverlayKey, { title: string; caption: string; src: string; poster: string; alt: string }> = {
  radio: {
    title: "titan radio",
    caption: "creative code",
    src: "/assets/site/titan-radio.mp4",
    poster: "/assets/site/titan-radio-poster.jpg",
    alt: "Creative Code Boiler Room Graphic for Titan Radio",
  },
  afterimage: {
    title: "figma afterimage",
    caption: "art installation",
    src: "/assets/site/rays.mp4",
    poster: "/assets/site/rays-poster.jpg",
    alt: "Rays, a looping light piece from Afterimage, a Figma art installation",
  },
}

export type Featured = {
  title: string
  caption: string
  href?: string
  overlay?: OverlayKey
  image?: string
  video?: string
  poster?: string
  alt: string
}

export const FEATURED: Featured[] = [
  { title: "titan radio", caption: "creative code", overlay: "radio", video: "/assets/site/titan-radio.mp4", poster: "/assets/site/titan-radio-poster.jpg", alt: "Creative Code Boiler Room Graphic for Titan Radio" },
  { title: "figma afterimage", caption: "art installation", overlay: "afterimage", video: "/assets/site/rays-tile.mp4", poster: "/assets/site/rays-tile-poster.jpg", alt: "Rays, a looping light piece from Afterimage, a Figma art installation" },
  { title: "infilla", caption: "presenting in sf", href: "/case-studies/infilla", image: "/assets/site/featured-infilla.jpg", alt: "Presenting Infilla Project in SF" },
  { title: "memorybox", caption: "mockup", href: "/case-studies/memory-box", image: "/assets/site/featured-memorybox.jpg", alt: "Memorybox Mockup" },
]

export type ProjectRow = { num: string; name: string; kind: string; link: string; href: string; external?: boolean; thumb: string }

export const PROJECTS: ProjectRow[] = [
  { num: "02", name: "aifa labs", kind: "branding · graphic design · marketing", link: "case study", href: "/case-studies/aifa", thumb: "/assets/site/thumb-aifa.jpg" },
  { num: "03", name: "titan radio", kind: "ux design · web dev", link: "site", href: "https://titanradio.org", external: true, thumb: "/assets/site/thumb-titan-radio.jpg" },
  { num: "04", name: "titan universe", kind: "user research · ux design · marketing · web dev", link: "case study", href: "/case-studies/titan-universe", thumb: "/assets/site/thumb-titan-universe.jpg" },
  { num: "05", name: "acm — associated works", kind: "ux design · graphic design · marketing · web dev", link: "case study", href: "/case-studies/ACM", thumb: "/assets/site/thumb-acm.jpg" },
  { num: "06", name: "memorybox", kind: "ux design", link: "case study", href: "/case-studies/memory-box", thumb: "/assets/site/thumb-memorybox.jpg" },
  { num: "07", name: "blogit!", kind: "ux design · web dev", link: "view", href: "/#projects", thumb: "/assets/site/thumb-blogit.jpg" },
]

export type MenuItem = { num: string; label: string; href: string; date?: string; external?: boolean }
export type MenuSection = { id: string; label: string; items: MenuItem[] }

export const MENU: MenuSection[] = [
  {
    id: "work",
    label: "work",
    items: [
      { num: "01", label: "toliveby studio", href: "https://toliveby.studio", date: "now", external: true },
      { num: "02", label: "truemarkets", href: "/about", date: "now" },
      { num: "03", label: "aifa labs", href: "/case-studies/aifa", date: "2023–26" },
      { num: "04", label: "infilla", href: "/case-studies/infilla", date: "2025–26" },
      { num: "05", label: "titan radio", href: "https://titanradio.org", date: "2023–25", external: true },
      { num: "06", label: "titan universe", href: "/case-studies/titan-universe", date: "2023–24" },
    ],
  },
  {
    id: "projects",
    label: "projects",
    items: [
      { num: "01", label: "infilla", href: "/case-studies/infilla" },
      { num: "02", label: "aifa labs", href: "/case-studies/aifa" },
      { num: "03", label: "titan radio", href: "https://titanradio.org", external: true },
      { num: "04", label: "titan universe", href: "/case-studies/titan-universe" },
      { num: "05", label: "acm — associated works", href: "/case-studies/ACM" },
      { num: "06", label: "memorybox", href: "/case-studies/memory-box" },
      { num: "07", label: "blogit!", href: "/#projects" },
    ],
  },
  {
    id: "about",
    label: "about",
    items: [
      { num: "", label: "bio", href: "/about" },
      { num: "", label: "contact", href: "#contact" },
      { num: "", label: "resume", href: RESUME_URL, external: true },
    ],
  },
]
