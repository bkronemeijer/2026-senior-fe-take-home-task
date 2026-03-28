import React from "react";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ hasError, className = "", ...rest }, ref) => {
    const base =
      "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 resize-y disabled:opacity-50";
    const normal =
      "border-stone-300 focus:border-emerald-600 focus:ring-emerald-500";
    const error = "border-red-400 focus:border-red-500 focus:ring-red-400";

    return (
      <textarea
        ref={ref}
        className={`${base} ${hasError ? error : normal} ${className}`}
        {...rest}
      />
    );
  },
);

Textarea.displayName = "Textarea";
