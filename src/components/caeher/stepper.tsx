import * as React from "react"
import { CheckIcon } from "lucide-react"
import { cn } from "../../lib/utils"

type StepStatus = "complete" | "current" | "upcoming"

type Step = {
  label: React.ReactNode
  description?: React.ReactNode
  status: StepStatus
  aside?: React.ReactNode
}

/** Lista vertical de etapas de un trámite (servicio social, registro de organización…). */
function Stepper({
  className,
  steps,
  ...props
}: Omit<React.ComponentProps<"ol">, "children"> & { steps: Step[] }) {
  return (
    <ol data-slot="stepper" className={cn("flex flex-col", className)} {...props}>
      {steps.map((step, i) => (
        <li
          key={i}
          data-status={step.status}
          aria-current={step.status === "current" ? "step" : undefined}
          className="group/step relative flex gap-3 border-b border-dashed py-2.5 last:border-b-0"
        >
          <span
            className={cn(
              "grid size-[22px] shrink-0 place-items-center rounded-full border-[1.5px] font-mono text-[10px]",
              step.status === "complete" && "border-success bg-success text-white",
              step.status === "current" &&
                "border-primary bg-brand-subtle text-brand-foreground ring-4 ring-primary/10",
              step.status === "upcoming" && "border-border-strong text-subtle-foreground"
            )}
          >
            {step.status === "complete" ? <CheckIcon className="size-3" strokeWidth={3} /> : i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div
              className={cn(
                "text-[13px] font-medium",
                step.status === "upcoming" && "text-muted-foreground"
              )}
            >
              {step.label}
            </div>
            {step.description && (
              <div className="mt-px text-[11.5px] text-subtle-foreground">{step.description}</div>
            )}
          </div>
          {step.aside && <div className="shrink-0 self-center">{step.aside}</div>}
        </li>
      ))}
    </ol>
  )
}

export { Stepper, type Step, type StepStatus }
