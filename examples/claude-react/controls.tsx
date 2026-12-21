import { forwardRef, useId } from "react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "outline";
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ type = "button", variant = "primary", className = "", ...props }, ref) {
    return <button {...props} type={type} ref={ref}
      className={`nc-button nc-${variant} ${className}`} />;
  },
);

type InputProps = ComponentPropsWithoutRef<"input"> & {
  label: ReactNode;
  hint?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input({ label, hint, error, id, className = "", ...props }, ref) {
    const generated = useId();
    const inputId = id ?? generated;
    const message = error || hint;
    const description = [props["aria-describedby"], message && `${inputId}-message`]
      .filter(Boolean).join(" ");
    return (
      <div className="nc-field">
        <label htmlFor={inputId}>{label}</label>
        <input {...props} id={inputId} ref={ref} className={`nc-input ${className}`}
          aria-invalid={error ? true : props["aria-invalid"]}
          aria-describedby={description || undefined} />
        {message && <small id={`${inputId}-message`} role={error ? "alert" : undefined}>
          {message}
        </small>}
      </div>
    );
  },
);

export function Card({ className = "", ...props }: ComponentPropsWithoutRef<"div">) {
  return <div {...props} className={`nc-card ${className}`} />;
}

export function Badge({ className = "", ...props }: ComponentPropsWithoutRef<"span">) {
  return <span {...props} className={`nc-badge ${className}`} />;
}

export function Divider({ label }: { label?: string }) {
  return label
    ? <div className="nc-divider">{label}</div>
    : <hr className="nc-rule" />;
}
