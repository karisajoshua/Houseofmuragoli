import type { ReactNode, InputHTMLAttributes } from "react";
export const fieldClass = "mt-1.5 w-full min-w-0 rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring";
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block min-w-0 text-sm font-medium">{label}{children}</label>;
}
export function TextField({ label, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return <Field label={label}><input {...props} className={fieldClass} /></Field>;
}
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return <section className="border-t py-6"><h2 className="mb-5 text-lg font-semibold">{title}</h2>{children}</section>;
}