import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";

interface FieldWrapperProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
  hint?: string;
}

export function FieldWrapper({ label, htmlFor, error, children, hint }: FieldWrapperProps) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="mt-1.5 text-sm text-slate-400">{hint}</p>
      ) : null}
    </div>
  );
}

const baseInputClasses =
  "block w-full rounded-lg border px-3 py-2.5 text-sm text-slate-900 shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 disabled:bg-slate-50 disabled:text-slate-400";

function inputStateClasses(hasError?: boolean) {
  return hasError
    ? "border-red-300 focus:border-red-500 focus:ring-red-200"
    : "border-slate-300 focus:border-slate-500 focus:ring-slate-200";
}

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ error, className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`${baseInputClasses} ${inputStateClasses(error)} ${className}`}
      {...props}
    />
  )
);
TextInput.displayName = "TextInput";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ error, className = "", ...props }, ref) => (
    <textarea
      ref={ref}
      className={`${baseInputClasses} ${inputStateClasses(error)} resize-none ${className}`}
      {...props}
    />
  )
);
TextArea.displayName = "TextArea";

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const SelectInput = forwardRef<HTMLSelectElement, SelectInputProps>(
  ({ error, className = "", children, ...props }, ref) => (
    <select
      ref={ref}
      className={`${baseInputClasses} ${inputStateClasses(error)} bg-white ${className}`}
      {...props}
    >
      {children}
    </select>
  )
);
SelectInput.displayName = "SelectInput";
