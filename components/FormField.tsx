import React, { useId } from "react";

interface FormFieldProps {
  label: string;
  hint?: string;
  required?: boolean;
  children: (props: { id: string }) => React.ReactNode;
}

export function FormField({
  label,
  hint,
  required = false,
  children,
}: FormFieldProps) {
  const id = useId();

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-stone-800">
        {label}
        {required && (
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
        )}
        {!required && (
          <span className="ml-1 text-stone-400 font-normal text-xs">
            (optional)
          </span>
        )}
      </label>

      {hint && <p className="text-xs text-stone-500">{hint}</p>}

      {children({ id })}
    </div>
  );
}
