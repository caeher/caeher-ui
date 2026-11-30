import * as React from "react"

import { cn } from "../../lib/utils"

/** Estilos tipográficos del sistema como componentes. */
function H1({ className, ...props }: React.ComponentProps<"h1">) {
  return <h1 data-slot="h1" className={cn("text-[clamp(44px,7vw,76px)]/[1.08] font-normal tracking-[-0.045em] text-balance", className)} {...props} />
}
function H2({ className, ...props }: React.ComponentProps<"h2">) {
  return <h2 data-slot="h2" className={cn("text-[32px]/[37px] font-normal tracking-[-1.6px] text-balance", className)} {...props} />
}
function H3({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="h3" className={cn("text-[23px]/[34.5px] font-normal tracking-[-0.6px]", className)} {...props} />
}
function H4({ className, ...props }: React.ComponentProps<"h4">) {
  return <h4 data-slot="h4" className={cn("text-xl/[30px] font-normal tracking-[-0.4px]", className)} {...props} />
}
function Lead({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="lead" className={cn("text-[25px]/[35px] tracking-[-0.6px] text-foreground", className)} {...props} />
}
function P({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="p" className={cn("text-base/[25.6px] text-muted-foreground not-first:mt-4", className)} {...props} />
}
function Muted({ className, ...props }: React.ComponentProps<"p">) {
  return <p data-slot="muted" className={cn("text-sm/[22.4px] text-text-soft", className)} {...props} />
}
function Small({ className, ...props }: React.ComponentProps<"small">) {
  return <small data-slot="small" className={cn("text-[13px]/5 text-text-dim", className)} {...props} />
}
function Blockquote({ className, ...props }: React.ComponentProps<"blockquote">) {
  return <blockquote data-slot="blockquote" className={cn("border-l-2 border-ring pl-6 text-muted-foreground italic", className)} {...props} />
}
function InlineCode({ className, ...props }: React.ComponentProps<"code">) {
  return <code data-slot="inline-code" className={cn("rounded-sm bg-tag px-1.5 py-0.5 font-mono text-[13px] text-tag-foreground", className)} {...props} />
}
function List({ className, ...props }: React.ComponentProps<"ul">) {
  return <ul data-slot="list" className={cn("my-4 ml-6 list-disc text-muted-foreground [&>li]:mt-2", className)} {...props} />
}

export { H1, H2, H3, H4, Lead, P, Muted, Small, Blockquote, InlineCode, List }
