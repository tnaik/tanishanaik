"use client"

import { useState, type MouseEvent, type ReactNode } from "react"

// The address is only assembled when someone clicks, so it never appears
// in the page source for scrapers to harvest.
const PARTS = ["tanishapnaik", "gmail", "com"]
const address = () => `${PARTS[0]}@${PARTS[1]}.${PARTS[2]}`

export function EmailLink({ className, label = "email", after }: { className?: string; label?: ReactNode; after?: ReactNode }) {
  const [state, setState] = useState<"idle" | "shown" | "copied">("idle")

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const addr = address()
    e.currentTarget.href = "mai" + "lto:" + addr
    setState("shown")
    try {
      navigator.clipboard?.writeText(addr).then(
        () => setState("copied"),
        () => {}
      )
    } catch {}
  }

  return (
    <a href="#contact" onClick={onClick} className={className}>
      <span>{state === "idle" ? label : `${state === "copied" ? "copied · " : ""}${address()}`}</span>
      {after}
    </a>
  )
}
