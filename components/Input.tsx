import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ hasError, className = "", ...rest }, ref) => {
    const base =
      "w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:opacity-50";
    const normal =
      "border-stone-300 focus:border-emerald-600 focus:ring-emerald-500";
    const error = "border-red-400 focus:border-red-500 focus:ring-red-400";

    return (
      <input
        ref={ref}
        className={`${base} ${hasError ? error : normal} ${className}`}
        {...rest}
      />
    );
  },
);

Input.displayName = "Input";
