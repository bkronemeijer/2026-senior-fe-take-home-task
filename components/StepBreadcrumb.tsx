import { useEffect, useState } from "react";
import { StepId, useTravellerFormStore } from "@/store/useTravellerFormStore";

const STEPS: { id: StepId; label: string }[] = [
  { id: 1, label: "Trip selection" },
  { id: 2, label: "Traveller details" },
  { id: 3, label: "Confirmation" },
];

export function StepBreadcrumb() {
  const [hasMounted, setHasMounted] = useState(false);
  const { currentStep, completedSteps, goToStep, isStepAccessible } =
    useTravellerFormStore();

  useEffect(() => {
    setHasMounted(true);
  }, []);

  return (
    <nav aria-label="Booking progress">
      <ol className="flex items-center gap-0">
        {STEPS.map((step, index) => {
          // Render default state until the component has mounted to avoid hydration mismatches
          const isActive = hasMounted ? step.id === currentStep : step.id === 1;
          const isCompleted = hasMounted
            ? completedSteps.includes(step.id)
            : false;
          const isAccessible = hasMounted
            ? isStepAccessible(step.id)
            : step.id === 1;
          const isLast = index === STEPS.length - 1;

          return (
            <li key={step.id} className="flex items-center">
              <button
                onClick={() => goToStep(step.id)}
                disabled={!isAccessible}
                aria-current={isActive ? "step" : undefined}
                aria-label={`Step ${step.id}: ${step.label}${isCompleted ? " (completed)" : ""}${isActive ? " (current)" : ""}${!isAccessible ? " (not yet available)" : ""}`}
                className={[
                  "flex items-center gap-2 rounded px-1 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2",
                  isActive
                    ? "text-emerald-700"
                    : isCompleted
                      ? "text-stone-700 hover:text-emerald-700 cursor-pointer"
                      : isAccessible
                        ? "text-stone-500 hover:text-stone-700 cursor-pointer"
                        : "text-stone-300 cursor-not-allowed",
                ].join(" ")}
              >
                {/* Step number circle */}
                <span
                  className={[
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs font-semibold border transition-colors",
                    isActive
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : isCompleted
                        ? "bg-emerald-100 text-emerald-700 border-emerald-300"
                        : isAccessible
                          ? "bg-white text-stone-500 border-stone-300"
                          : "bg-white text-stone-300 border-stone-200",
                  ].join(" ")}
                  aria-hidden="true"
                >
                  {isCompleted && !isActive ? (
                    // Checkmark for completed steps
                    <svg
                      viewBox="0 0 12 12"
                      fill="currentColor"
                      className="h-3 w-3"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.28 2.28a.75.75 0 00-1.06 0L4.5 6.99 2.78 5.27a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l5.25-5.25a.75.75 0 000-1.06z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>

                <span className="hidden sm:inline">{step.label}</span>
              </button>

              {/* Divider arrow */}
              {!isLast && (
                <svg
                  aria-hidden="true"
                  className="mx-1 h-4 w-4 flex-shrink-0 text-stone-300"
                  viewBox="0 0 16 16"
                  fill="none"
                >
                  <path
                    d="M6 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
