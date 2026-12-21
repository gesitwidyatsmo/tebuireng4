"use client";

import {
  cloneElement,
  isValidElement,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface AdminFieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
}

type LabelableProps = { id?: string; "aria-describedby"?: string };

function isLabelableType(type: unknown): boolean {
  return (
    type === AdminInput ||
    type === AdminSelect ||
    type === AdminTextarea ||
    type === "input" ||
    type === "select" ||
    type === "textarea"
  );
}

export function AdminField({
  label,
  htmlFor,
  hint,
  children,
}: AdminFieldProps) {
  const generatedId = useId();
  const element = isValidElement<LabelableProps>(children) ? children : null;
  const labelable = element !== null && isLabelableType(element.type);
  const controlId =
    htmlFor ?? element?.props.id ?? (labelable ? generatedId : undefined);
  const hintId = hint ? `${controlId ?? generatedId}-hint` : undefined;

  let control = children;
  if (element && labelable) {
    const patch: LabelableProps = {};
    if (!element.props.id) {
      patch.id = controlId;
    }
    if (hintId) {
      const existingDescribedBy = element.props["aria-describedby"];
      patch["aria-describedby"] = existingDescribedBy
        ? `${existingDescribedBy} ${hintId}`
        : hintId;
    }
    if (Object.keys(patch).length > 0) {
      control = cloneElement(element, patch);
    }
  }

  return (
    <div className="space-y-1.5">
      {labelable || htmlFor ? (
        <label
          htmlFor={controlId}
          className="block text-sm font-semibold text-ink"
        >
          {label}
        </label>
      ) : (
        <span className="block text-sm font-semibold text-ink">{label}</span>
      )}
      {control}
      {hint && (
        <p id={hintId} className="text-xs leading-relaxed text-muted">
          {hint}
        </p>
      )}
    </div>
  );
}

const baseControlClass =
  "w-full rounded-[var(--radius-control)] border border-line bg-surface px-3.5 text-base text-ink transition-colors placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/25 disabled:cursor-not-allowed disabled:bg-cream/70 disabled:text-muted";

export function AdminInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(baseControlClass, "min-h-11 py-2", className)} {...props} />;
}

export function AdminSelect({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(baseControlClass, "min-h-11 py-2", className)} {...props}>
      {children}
    </select>
  );
}

export function AdminTextarea({
  className,
  rows = 3,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={cn(baseControlClass, "py-2.5", className)}
      {...props}
    />
  );
}

export function AdminFeedback({
  status,
  message,
}: {
  status: "idle" | "success" | "error";
  message: string;
}) {
  if (status === "idle" || !message) return null;

  const isError = status === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2.5 rounded-[var(--radius-control)] border px-4 py-3 text-sm",
        isError
          ? "border-danger/30 bg-danger/10 text-danger"
          : "border-success/30 bg-primary-soft/60 text-primary-dark",
      )}
    >
      {isError ? (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      ) : (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
      )}
      <span>{message}</span>
    </div>
  );
}
