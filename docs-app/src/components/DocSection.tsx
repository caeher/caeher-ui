import * as React from "react"
import { Eyebrow } from "../../../src"
import { sectionId } from "../lib/sections"

type DocSectionProps = {
  title: string
  id?: string
  children: React.ReactNode
}

export function DocSection({ title, id, children }: DocSectionProps) {
  const anchor = id ?? sectionId(title)
  return (
    <section id={anchor} className="scroll-mt-24 grid gap-4 border-b border-border py-8">
      <Eyebrow>{title}</Eyebrow>
      {children}
    </section>
  )
}