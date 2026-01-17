import { cn } from "#/packages/ui/src/lib/utils";
import { cva } from "class-variance-authority";
import React from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "enocsi"
  | "link";
type ButtonSize = "sm" | "md" | "lg" | "link" | "icon" | "default";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const baseClasses =
  "inline-flex items-center justify-center font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer";

const variantClasses = {
  primary:
    "bg-linear-20 from-accent to-accent-secondary hover:from-accent-secondary hover:to-accent text-white focus:ring-primary dark:bg-primary dark:hover:bg-primary-secondary",
  secondary:
    "bg-blue-100 text-blue-800 hover:bg-blue-200 focus:ring-blue-500 dark:bg-blue-800 dark:text-blue-100 dark:hover:bg-blue-700",
  outline:
    "border border-gray-300 text-gray-700 hover:bg-gray-50 focus:ring-[oklch(0.71_0.1257_215.22)] dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700",
  ghost:
    "text-gray-600 hover:bg-gray-100 focus:ring-gray-500 dark:text-gray-300 dark:hover:bg-gray-700",
  danger:
    "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 dark:bg-red-700 dark:hover:bg-red-600",
  link: "text-accent hover:text-accent/80 focus:ring-accent/50",
  enocsi:
    "bg-cyan-500 text-white hover:bg-cyan-600 focus:ring-cyan-500 dark:bg-cyan-500 dark:text-cyan-100 dark:hover:bg-cyan-600",
};

const sizeClasses = {
  link: "px-0 py-0 text-sm",
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
  icon: "px-2 py-2 text-base",
  default: "px-4 py-2 text-base",
};

export const buttonVariants = cva(baseClasses, {
  variants: {
    variant: variantClasses,
    size: sizeClasses,
  },
});

const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}) => {
  const loadingClasses = isLoading ? "opacity-80 cursor-not-allowed" : "";
  const widthClasses = fullWidth ? "w-full" : "";

  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        baseClasses,
        variantClasses[variant],
        sizeClasses[size],
        loadingClasses,
        widthClasses,
        className
      )}
      {...props}
    >
      {isLoading && (
        <svg
          className="-ml-1 mr-2 h-4 w-4 animate-spin text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          ></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {!isLoading && leftIcon && <span className="mr-2">{leftIcon}</span>}
      {children}
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};

export { Button };
