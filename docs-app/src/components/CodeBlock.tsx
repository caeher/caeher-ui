type CodeBlockProps = {
  children: string
  label?: string
}

export function CodeBlock({ children, label }: CodeBlockProps) {
  return (
    <div className="grid gap-2">
      {label && <h3 className="font-mono text-xs uppercase tracking-wider text-text-dim">{label}</h3>}
      <pre className="overflow-x-auto rounded-lg border border-border-card bg-background px-4 py-3 font-mono text-xs leading-relaxed text-foreground">
        {children}
      </pre>
    </div>
  )
}
