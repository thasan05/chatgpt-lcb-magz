import { ButtonHTMLAttributes } from "react";
import { clsx } from "clsx";

export function Button({ className, variant = "primary", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-[#0A66C2] text-white shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 hover:bg-[#0958a8]",
        variant === "secondary" && "border border-slate-200 bg-white text-slate-900 hover:border-blue-200 hover:bg-blue-50",
        variant === "ghost" && "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
        className
      )}
      {...props}
    />
  );
}
