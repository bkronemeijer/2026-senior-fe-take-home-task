import { StepId, useTravellerFormStore } from "@/store/useTravellerFormStore";
import React from "react";
import { Button } from "./Button";

interface StepPlaceholderProps {
  stepId: StepId;
  title: string;
  description?: string;
}

export function StepPlaceholder({
  stepId,
  title,
  description,
}: StepPlaceholderProps) {
  const { completeStep } = useTravellerFormStore();

  return (
    <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-8 py-16 text-center">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-stone-200 text-stone-500">
        <span className="text-lg font-semibold">{stepId}</span>
      </div>

      <h2 className="mb-2 text-xl font-semibold text-stone-700">{title}</h2>

      {description && (
        <p className="mb-6 text-sm text-stone-500">{description}</p>
      )}

      {!description && (
        <p className="mb-6 text-sm text-stone-400">
          This step is not yet implemented. In the future, you will see the form
          or content for this step here.
        </p>
      )}

      {stepId < 3 && (
        <Button variant="primary" onClick={() => completeStep(stepId)}>
          Continue to next step →
        </Button>
      )}
    </div>
  );
}
