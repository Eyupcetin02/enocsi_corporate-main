import { Check, Copy, Eye, EyeOff } from "lucide-react";
import React, { forwardRef } from "react";

import { cn } from "../lib/utils.js";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string | React.ReactNode;
  error?: string;
  showPasswordToggle?: boolean;
  showCopyButton?: boolean;
  onCopy?: () => void;
  copySuccess?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      className,
      type = "text",
      showPasswordToggle,
      showCopyButton,
      onCopy,
      copySuccess,
      fullWidth = true,
      leftIcon,
      id,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const inputType = type === "password" && showPassword ? "text" : type;

    const handleTogglePassword = () => {
      setShowPassword((prev) => !prev);
    };

    return (
      <div className={`mb-4 ${fullWidth ? "w-full" : ""}`}>
        {label && (
          <label
            htmlFor={id}
            className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            {label}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              {leftIcon}
            </div>
          )}
          <input
            id={id}
            ref={ref}
            type={inputType}
            className={cn(
              "block rounded-md transition duration-200",
              "border-gray-300 dark:border-gray-600",
              "bg-white text-gray-900 dark:bg-gray-800 dark:text-gray-100",
              "focus:ring focus:ring-[oklch(0.71_0.1257_215.22)] focus:ring-opacity-50",
              {
                "border-red-500 dark:border-red-500": error,
                "focus:border-[oklch(0.71_0.1257_215.22)] dark:focus:border-[oklch(0.71_0.1257_215.22)]":
                  !error,
                "pl-10": leftIcon,
                "pr-10": showPasswordToggle || showCopyButton,
                "w-full": fullWidth,
              },
              className
            )}
            {...props}
          />
          {type === "password" && showPasswordToggle && (
            <button
              type="button"
              onClick={handleTogglePassword}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none dark:text-gray-400 dark:hover:text-gray-300"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          )}
          {showCopyButton && (
            <button
              type="button"
              onClick={onCopy}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none dark:text-gray-400 dark:hover:text-gray-300"
              title="Copy to clipboard"
            >
              {copySuccess ? (
                <Check size={18} className="text-green-600" />
              ) : (
                <Copy size={18} />
              )}
            </button>
          )}
        </div>
        {error && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export { Input };
