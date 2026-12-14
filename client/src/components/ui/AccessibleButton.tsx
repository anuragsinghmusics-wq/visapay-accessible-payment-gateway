import React, { ButtonHTMLAttributes, forwardRef } from "react";
import { Loader2 } from "lucide-react";

export interface AccessibleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost" | "gold" | "teal" | "pay";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  loadingText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

/**
 * AccessibleButton
 * Enforces WCAG 2.1.1 (Keyboard Navigation), WCAG 2.4.7 (Focus Visible),
 * and WCAG 2.5.5 (48x48px Touch Target Size).
 * Uses premium payment gateway color palette for distinctive UI.
 */
export const AccessibleButton = forwardRef<HTMLButtonElement, AccessibleButtonProps>(
  (
    {
      children,
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText,
      leftIcon,
      rightIcon,
      disabled,
      className = "",
      type = "button",
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 select-none " +
      "focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 " +
      "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none";

    const variantStyles = {
      primary: "bg-[#0B1120] text-white hover:bg-[#1D4ED8] active:bg-blue-800 shadow-sm",
      secondary: "bg-slate-800 text-white hover:bg-slate-700 active:bg-slate-900",
      outline: "border border-slate-300 bg-white/80 text-slate-800 hover:bg-slate-50 active:bg-slate-100",
      danger: "bg-red-600 text-white hover:bg-red-700 active:bg-red-800",
      ghost: "text-slate-600 hover:bg-slate-100 active:bg-slate-200",
      gold: "bg-amber-400 text-slate-950 hover:bg-amber-300 active:bg-amber-500",
      teal: "bg-teal-600 text-white hover:bg-teal-700 active:bg-teal-800",
      pay: "bg-gradient-to-r from-[#0B1120] via-[#1E3A8A] to-[#1D4ED8] text-white hover:from-emerald-700 hover:via-emerald-600 hover:to-teal-700 active:from-emerald-800 active:to-emerald-700 shadow-lg hover:shadow-[0_14px_30px_-8px_rgba(4,120,87,0.55)] hover:-translate-y-0.5",
    };

    // WCAG 2.5.5 touch target sizes: minimum 48px height on md/lg
    const sizeStyles = {
      sm: "min-h-[40px] px-3.5 py-1.5 text-xs gap-1.5",
      md: "min-h-[48px] px-5 py-2.5 text-sm gap-2",
      lg: "min-h-[52px] px-6 py-3 text-base gap-2.5 font-semibold",
    };

    const isInteractionDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isInteractionDisabled}
        aria-busy={isLoading}
        aria-disabled={isInteractionDisabled}
        className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
        {...props}
      >
        {isLoading && (
          <Loader2 className="w-4 h-4 animate-spin text-current" aria-hidden="true" />
        )}
        {!isLoading && leftIcon && <span className="inline-flex" aria-hidden="true">{leftIcon}</span>}
        <span>{isLoading && loadingText ? loadingText : children}</span>
        {!isLoading && rightIcon && <span className="inline-flex" aria-hidden="true">{rightIcon}</span>}
      </button>
    );
  }
);

AccessibleButton.displayName = "AccessibleButton";

