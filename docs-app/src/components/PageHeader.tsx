import * as React from "react"
import { Link } from "react-router"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator, Eyebrow } from "../../../src"
import type { PageStatus } from "../lib/registry"
import { CopyPageButton } from "./CopyPageButton"
import { StatusBadge } from "./StatusBadge"

type PageHeaderProps = {
  /** Antetítulo de las páginas sin jerarquía (índices, 404). */
  eyebrow?: string
  /** Páginas por encima de esta; sustituye al antetítulo. Sin `to` se muestra como texto. */
  trail?: { label: string; to?: string }[]
  title: string
  description?: string
  status?: PageStatus
  children?: React.ReactNode
}

export function PageHeader({ eyebrow, trail, title, description, status, children }: PageHeaderProps) {
  return (
    <header className="grid gap-3 border-b border-border pt-10 pb-8">
      {trail ? (
        <Breadcrumb aria-label="Ruta de navegación">
          <BreadcrumbList className="text-xs sm:gap-1.5">
            {trail.map((crumb, index) => (
              <React.Fragment key={crumb.label}>
                {index > 0 && <BreadcrumbSeparator />}
                <BreadcrumbItem>
                  {crumb.to ? (
                    <BreadcrumbLink asChild>
                      <Link to={crumb.to} className="no-underline">
                        {crumb.label}
                      </Link>
                    </BreadcrumbLink>
                  ) : (
                    crumb.label
                  )}
                </BreadcrumbItem>
              </React.Fragment>
            ))}
          </BreadcrumbList>
        </Breadcrumb>
      ) : (
        eyebrow && <Eyebrow>{eyebrow}</Eyebrow>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[clamp(28px,3.2vw,40px)]/[1.15] font-normal tracking-[-0.04em] text-foreground">{title}</h1>
          <StatusBadge status={status} />
        </div>
        <CopyPageButton />
      </div>
      {description && <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>}
      {children}
    </header>
  )
}
