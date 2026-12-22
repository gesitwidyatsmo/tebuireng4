import { Card } from "@/components/ui/Card";
import { PSB_STEPS, type PsbStep } from "@/data/ppdb";

interface StepFlowProps {
  steps?: PsbStep[];
}

export function StepFlow({ steps = PSB_STEPS }: StepFlowProps) {
  return (
    <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
      {steps.map((step, idx) => (
        <li key={step.stepNumber} className="h-full">
          <Card delayIndex={idx} className="flex h-full flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-base font-bold text-white tabular-nums">
                {step.stepNumber}
              </span>
              <span className="h-0.5 flex-1 bg-line" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h3 className="font-heading text-lg font-bold text-ink">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted md:text-base">
                {step.description}
              </p>
            </div>
          </Card>
        </li>
      ))}
    </ol>
  );
}
